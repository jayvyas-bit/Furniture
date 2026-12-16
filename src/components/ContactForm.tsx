"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { playSound } from "@/lib/sound";

const field =
  "focus-ring w-full border-0 border-b border-line bg-transparent py-3 text-[17px] text-ink outline-none transition-colors duration-500 placeholder:text-muted/70 hover:border-ink focus:border-ink";

const AUDIENCES = [
  ["private", "Private client"],
  ["trade", "Trade / designer"],
] as const;
const INTENTS = [
  ["enquiry", "Enquire"],
  ["viewing", "Book a viewing"],
  ["swatches", "Request swatches"],
] as const;

// Posts to /api/enquiry. ?piece= and ?intent= prefill it from product pages.
export function ContactForm({ pieces }: { pieces: string[] }) {
  const params = useSearchParams();
  const startIntent = INTENTS.find(([v]) => v === params.get("intent"))?.[0] ?? "enquiry";
  const startPiece = pieces.includes(params.get("piece") ?? "") ? params.get("piece")! : "";
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [audience, setAudience] = useState<string>("private");
  const [intent, setIntent] = useState<string>(startIntent);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(f), audience, intent }),
      });
      if (!res.ok) throw new Error((await res.json()).error ?? "");
      setSent(true);
      playSound("sent");
    } catch (err) {
      setError((err as Error).message || "We could not send that. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <div
        role="status"
        className="view-in flex min-h-[22rem] flex-col justify-between rounded-[9px] border border-ink p-6 md:p-[2.5rem]"
      >
        <p className="label text-muted">(Received)</p>
        <div>
          <p className="display text-[clamp(36px,4.6vw,6rem)]">Thank you.</p>
          <p className="mt-4 max-w-sm text-[17px] text-muted">
            We read every message ourselves and will reply within two working
            days.
          </p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="focus-ring mt-8 text-[14px] underline underline-offset-4"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-[9px] border border-line p-6 transition-colors duration-500 focus-within:border-ink md:p-[2.5rem]"
    >
      <div className="grid gap-8 md:grid-cols-2 md:gap-x-[2rem]">
        {[
          ["I am a", AUDIENCES, audience, setAudience],
          ["I would like to", INTENTS, intent, setIntent],
        ].map(([title, opts, value, set]) => (
          <div key={title as string} role="group" aria-label={title as string} className="md:col-span-2">
            <p className="label mb-3 text-muted">({title as string})</p>
            <div className="flex flex-wrap gap-2">
              {(opts as readonly (readonly [string, string])[]).map(([v, l]) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={value === v}
                  onClick={() => (set as (v: string) => void)(v)}
                  className={`focus-ring min-h-11 rounded-full border px-5 text-[14px] transition-colors duration-500 ${
                    value === v ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        ))}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <label className="block">
          <span className="label text-muted">(Name)</span>
          <input
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
            className={field}
          />
        </label>
        <label className="block">
          <span className="label text-muted">(Email)</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={field}
          />
        </label>
        <label className="block md:col-span-2">
          <span className="label text-muted">(Interested in)</span>
          <select name="piece" defaultValue={startPiece} className={`${field} appearance-none`}>
            <option value="">Something else</option>
            {pieces.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
        <label className="block md:col-span-2">
          <span className="label text-muted">(Message)</span>
          <textarea
            name="message"
            required
            rows={5}
            placeholder="Tell us about your room, sizes, finishes, timing…"
            className={`${field} resize-none`}
          />
        </label>
      </div>
      {error && (
        <p role="alert" className="mt-6 text-[14px] text-bronze">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="focus-ring magnetic mt-10 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-[15px] text-paper transition hover:opacity-85 disabled:opacity-50"
      >
        {busy ? "Sending…" : "Send message"} <span aria-hidden>→</span>
      </button>
    </form>
  );
}
