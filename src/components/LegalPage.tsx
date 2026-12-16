import Link from "next/link";

export type LegalSection = { title: string; body: string[] };

// Quiet long-form layout shared by the Privacy and Terms pages.
export function LegalPage({
  label,
  title,
  updated,
  intro,
  sections,
}: {
  label: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <div className="px-5 pt-24 pb-8 md:px-[1.25rem] md:pt-[8rem]">
      <p className="label text-muted">({label})</p>
      <h1 className="display mt-6 text-[clamp(44px,6.6vw,8rem)] leading-[0.98]">
        <span className="reveal-line">
          <span>{title}</span>
        </span>
      </h1>

      <div className="mt-14 grid gap-10 md:mt-[6rem] lg:grid-cols-[1.25fr_1fr] lg:gap-[1.25rem]">
        <div>
          <p className="label text-muted">(Last updated {updated})</p>
          <p className="mt-6 max-w-xl text-[17px]">{intro}</p>
        </div>
        <ol className="lg:px-[3rem]">
          {sections.map((s, i) => (
            <li key={s.title} className="border-t border-line py-8 first:border-t-0 first:pt-0">
              <h2 className="flex items-baseline gap-4 text-[1.5rem] font-light leading-tight tracking-[-0.03em]">
                <span className="label text-muted">({String(i + 1).padStart(2, "0")})</span>
                {s.title}
              </h2>
              {s.body.map((p) => (
                <p key={p} className="mt-3 max-w-xl text-[16px] text-muted">
                  {p}
                </p>
              ))}
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-16 text-[15px] text-muted md:mt-[6rem]">
        Questions about this page?{" "}
        <Link href="/contact" className="underline decoration-ink/40 underline-offset-4 hover:decoration-ink">
          Get in touch
        </Link>
        .
      </p>
    </div>
  );
}
