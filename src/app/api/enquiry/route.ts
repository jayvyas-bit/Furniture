import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

const AUDIENCES = ["private", "trade"] as const;
const INTENTS = ["enquiry", "viewing", "swatches"] as const;
const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

// Validates an enquiry and stores it. Until a mail service is connected, each
// enquiry is appended to data/enquiries.jsonl (local) and, when
// ENQUIRY_WEBHOOK_URL is set, forwarded there (Slack, Zapier, a CRM, ...).
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real people never fill this hidden field.
  if (clean(body.website, 100)) return Response.json({ ok: true });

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

  try {
    const dir = path.join(process.cwd(), "data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "enquiries.jsonl"), JSON.stringify(enquiry) + "\n");
  } catch {
    // Read-only filesystems (serverless) rely on the webhook below.
  }

  const hook = process.env.ENQUIRY_WEBHOOK_URL;
  if (hook) {
    try {
      await fetch(hook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: `New ${enquiry.intent} (${enquiry.audience}) from ${enquiry.name} <${enquiry.email}> about ${enquiry.piece || "general"}: ${enquiry.message}`, ...enquiry }),
      });
    } catch {
      return Response.json({ error: "We could not send that. Please try again." }, { status: 502 });
    }
  }

  return Response.json({ ok: true });
}
