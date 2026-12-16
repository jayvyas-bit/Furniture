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

export default function ContactPage() {
  return (
    <div className="px-5 pt-24 pb-8 md:px-[1.25rem] md:pt-[8rem]">
      <p className="label text-muted">(Contact)</p>
      <h1 className="display mt-6 max-w-[14ch] text-[clamp(48px,9vw,11rem)]">
        <span className="reveal-line">
          <span>Tell us about</span>
        </span>
        <span className="reveal-line">
          <span style={{ ["--d" as string]: "120ms" }}><span className="serif">your</span> home.</span>
        </span>
      </h1>

      <div className="mt-14 grid gap-12 md:mt-[6rem] lg:grid-cols-[1.25fr_1fr] lg:gap-[1.25rem]">
        <Suspense fallback={<div className="min-h-[30rem] rounded-[9px] border border-line" />}>
          <ContactForm pieces={PRODUCTS.map((p) => p.name)} />
        </Suspense>

        <aside className="lg:px-[3rem]">
          <p className="max-w-md text-[17px] text-muted">
            Ask about a piece, request a size or finish, or book a time to see
            fabrics and samples. {BRAND.name} replies to every message within
            two working days.
          </p>
          <dl className="mt-10 border-t border-line">
            {DETAILS.map((d) => (
              <div
                key={d.label}
                className="sd-rise grid grid-cols-[140px_1fr] gap-4 border-b border-line py-4 text-[14px]"
              >
                <dt className="label text-muted">({d.label})</dt>
                <dd>
                  {d.value.map((v) => (
                    <span key={v} className="block">
                      {v}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </div>
  );
}
