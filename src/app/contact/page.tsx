import type { Metadata } from "next";
import { BRAND, PRODUCTS } from "@/lib/data";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Visit the studio, ask about a piece or start a made-to-order project.",
};

const DETAILS = [
  { label: "Studio", value: ["12 Placeholder Lane", "Your City"] },
  { label: "Email", value: ["hello@example.com"] },
  { label: "Telephone", value: ["+00 000 000 0000"] },
  { label: "Hours", value: ["Tuesday to Saturday", "10:00 to 18:00, by appointment"] },
  { label: "Lead time", value: ["10 to 14 weeks, made to order"] },
];

const STEPS = [
  ["We reply", "Within two working days, by a person."],
  ["First drawing", "Sizes, finish and a clear price for your room."],
  ["Made and placed", "10 to 14 weeks, delivered and set by us."],
];

export default function ContactPage() {
  return (
    <div className="px-5 pt-24 pb-8 md:px-[1.25rem] md:pt-[8rem]">
      <p className="label text-muted">(Contact)</p>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-[1.25rem]">
        <h1 className="display text-[clamp(44px,6.6vw,8rem)] leading-[0.98]">
          <span className="reveal-line">
            <span>Tell us about</span>
          </span>
          <span className="reveal-line">
            <span style={{ ["--d" as string]: "120ms" }}><span className="serif">your</span> home.</span>
          </span>
        </h1>
        <p className="sd-rise max-w-[30rem] text-[clamp(16px,1.2vw,19px)] leading-relaxed text-muted lg:px-[3rem] lg:pb-3">
          Ask about a piece, request a size or finish, or book a time to see
          fabrics and samples. {BRAND.name} replies to every message within
          two working days.
        </p>
      </div>

      <div className="mt-14 grid gap-14 border-t border-line pt-10 md:mt-[5rem] md:pt-14 lg:grid-cols-[1.25fr_1fr] lg:gap-[1.25rem]">
        <Suspense fallback={<div className="min-h-[30rem]" />}>
          <ContactForm pieces={PRODUCTS.map((p) => p.name)} />
        </Suspense>

        <aside className="lg:px-[3rem]">
          <div className="lg:sticky lg:top-24">
            <p className="label text-muted">(Details)</p>
            <dl className="mt-6 grid gap-x-6 gap-y-7 sm:grid-cols-2">
              {DETAILS.filter((d) => d.label !== "Lead time").map((d) => (
                <div key={d.label} className="sd-rise">
                  <dt className="label text-muted">({d.label})</dt>
                  <dd className="mt-2 text-[16px] leading-snug">
                    {d.value.map((v) => (
                      <span key={v} className="block">
                        {v}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="label mt-14 text-muted">(What happens next)</p>
            <ol className="mt-6 border-t border-line">
              {STEPS.map(([t, d], i) => (
                <li key={t} className="sd-rise grid grid-cols-[2.5rem_1fr] gap-2 border-b border-line py-5">
                  <span className="label pt-1 text-muted">0{i + 1}</span>
                  <div>
                    <p className="display text-[clamp(20px,1.6vw,26px)]">{t}</p>
                    <p className="mt-1 text-[14px] text-muted">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}
