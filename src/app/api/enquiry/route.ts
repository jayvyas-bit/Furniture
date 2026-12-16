import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

const AUDIENCES = ["private", "trade"] as const;
const INTENTS = ["enquiry", "viewing", "swatches"] as const;
const INTENT_LABEL: Record<string, string> = {
  enquiry: "Enquiry",
  viewing: "Viewing request",
  swatches: "Swatch request",
};
const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
// Header values must stay on one line.
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

// Light in-memory rate limit (per server instance): 5 enquiries / 10 min / IP.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

async function turnstileOk(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured: honeypot + timing only
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    return ((await res.json()) as { success?: boolean }).success === true;
  } catch {
    return false;
  }
}

async function sendMail(payload: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
}

// Validates an enquiry, then:
//  1. emails it to the studio (ENQUIRY_TO) with reply-to set to the customer,
//  2. emails the customer a confirmation,
//  3. keeps a local copy in data/enquiries.jsonl and, if set, forwards it to
//     ENQUIRY_WEBHOOK_URL (Slack, Zapier, a CRM ...).
// Without RESEND_API_KEY the enquiry is only stored/forwarded (dev mode).
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";

  // Honeypot, and anything submitted faster than a human can fill the form.
  const tooFast = Date.now() - Number(body.t) < 3000;
  if (clean(body.website, 100) || tooFast) return Response.json({ ok: true });

  if (limited(ip)) {
    return Response.json(
      { error: "Too many messages. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  const enquiry = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    audience: clean(body.audience, 20),
    intent: clean(body.intent, 20),
    piece: clean(body.piece, 120),
    message: clean(body.message, 4000),
    receivedAt: new Date().toISOString(),
  };

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email);
  if (
    !enquiry.name ||
    !emailOk ||
    !enquiry.message ||
    !(AUDIENCES as readonly string[]).includes(enquiry.audience) ||
    !(INTENTS as readonly string[]).includes(enquiry.intent)
  ) {
    return Response.json(
      { error: "Please check your name, email and message." },
      { status: 422 },
    );
  }

  if (!(await turnstileOk(clean(body.cf, 4096), ip))) {
    return Response.json(
      { error: "We could not verify you are human. Please try again." },
      { status: 400 },
    );
  }

  // Local copy (ignored on read-only/serverless filesystems).
  try {
    const dir = path.join(process.cwd(), "data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "enquiries.jsonl"), JSON.stringify(enquiry) + "\n");
  } catch {}

  const label = INTENT_LABEL[enquiry.intent];
  const about = enquiry.piece || "General";
  let delivered = false;

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO;
  const from = process.env.ENQUIRY_FROM || "Aurelle <onboarding@resend.dev>";
  if (key && to) {
    try {
      await sendMail({
        from,
        to: to.split(",").map((s) => s.trim()),
        reply_to: enquiry.email,
        subject: oneLine(`${label}: ${about} — ${enquiry.name}`),
        text: `${label} (${enquiry.audience})\nFrom: ${enquiry.name} <${enquiry.email}>\nAbout: ${about}\n\n${enquiry.message}\n\nReceived ${enquiry.receivedAt}`,
        html: `<p><strong>${esc(label)}</strong> (${esc(enquiry.audience)})</p>
<p>From: ${esc(enquiry.name)} &lt;${esc(enquiry.email)}&gt;<br>About: ${esc(about)}</p>
<p style="white-space:pre-wrap">${esc(enquiry.message)}</p>
<p style="color:#777">Reply to this email to answer ${esc(enquiry.name)} directly.</p>`,
      });
      delivered = true;
      // Customer confirmation; failure here must not fail the enquiry.
      sendMail({
        from,
        to: [enquiry.email],
        reply_to: to.split(",")[0].trim(),
        subject: "We have received your message — Aurelle",
        text: `Dear ${enquiry.name},\n\nThank you for getting in touch. We read every message ourselves and will reply within two working days.\n\nYour message:\n${enquiry.message}\n\nAurelle`,
        html: `<p>Dear ${esc(enquiry.name)},</p>
<p>Thank you for getting in touch. We read every message ourselves and will reply within two working days.</p>
<p style="color:#777;white-space:pre-wrap">Your message:\n${esc(enquiry.message)}</p>
<p>Aurelle</p>`,
      }).catch(() => {});
    } catch {
      // fall through to the webhook / error below
    }
  }

  const hook = process.env.ENQUIRY_WEBHOOK_URL;
  if (hook) {
    try {
      await fetch(hook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: `New ${enquiry.intent} (${enquiry.audience}) from ${enquiry.name} <${enquiry.email}> about ${about}: ${enquiry.message}`, ...enquiry }),
      });
      delivered = true;
    } catch {}
  }

  // In production at least one channel must have worked, or the visitor is told.
  const configured = Boolean((key && to) || hook);
  if (configured && !delivered) {
    return Response.json(
      { error: "We could not send that. Please try again, or email us directly." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
