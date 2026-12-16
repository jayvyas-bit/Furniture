import Link from "next/link";
import { BRAND, COLLECTIONS, PRODUCTS } from "@/lib/data";
import { NAV } from "@/lib/nav";

/* Line-drawn furniture standing on the footer's horizon lines.
   Stroke only, inherits the ink colour, so it follows light and dark themes. */
const LINE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
};

function Sofa({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 110" aria-hidden className={className}>
      <g {...LINE}>
        <path d="M30 100V44q0-22 22-22h196q22 0 22 22v56" />
        <path d="M6 100V62q0-16 16-16h8v54" />
        <path d="M294 100V62q0-16-16-16h-8v54" />
        <path d="M30 100h240M30 76h240" />
        <path d="M150 76V52M90 76V52M210 76V52" />
        <path d="M30 100v8M270 100v8" />
      </g>
    </svg>
  );
}

function FloorLamp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 300" aria-hidden className={className}>
      <g {...LINE}>
        <path d="M34 10h52l18 62H16Z" />
        <path d="M60 72v214" />
        <path d="M30 292q30-10 60 0" />
        <path d="M24 72h72" />
      </g>
    </svg>
  );
}

function LoungeChair({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 190" aria-hidden className={className}>
      <g {...LINE}>
        <path d="M44 100q-6-70 30-86 28-10 52 6 22 18 20 80" />
        <path d="M30 104q0-16 16-16h108q16 0 16 16v28H30Z" />
        <path d="M30 132v6h140v-6" />
        <path d="M46 138l-8 46M154 138l8 46" />
        <path d="M70 88q30-14 60 0" />
      </g>
    </svg>
  );
}

function SideTable({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 170" aria-hidden className={className}>
      <g {...LINE}>
        <ellipse cx="75" cy="30" rx="62" ry="14" />
        <path d="M13 30v8q0 14 62 14t62-14v-8" />
        <path d="M44 50l-14 114M106 50l14 114" />
        <path d="M37 112q38 12 76 0" />
      </g>
    </svg>
  );
}

function Vase({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 190" aria-hidden className={className}>
      <g {...LINE}>
        <path d="M34 10h22M36 10v34q-26 20-26 64 0 70 35 78 35-8 35-78 0-44-26-64V10" />
        <path d="M18 100q27 12 54 0" />
      </g>
    </svg>
  );
}

function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 140" aria-hidden className={className} preserveAspectRatio="xMinYMax meet">
      <path
        fillRule="evenodd"
        fill="currentColor"
        d="M0 140V50a50 50 0 0 1 100 0v90H70V92H30v48ZM30 52a20 20 0 0 1 40 0v14H30Z"
      />
    </svg>
  );
}

const link = "focus-ring -mx-2 inline-flex min-h-11 items-center px-2 hover:underline underline-offset-4";

export function SiteFooter() {
  const featured = PRODUCTS.slice(0, 6);

  return (
    <footer
      className="mt-24 overflow-hidden border-t border-line"
      style={{ background: "color-mix(in srgb, var(--ink) 6%, var(--paper))" }}
    >
      <div className="grid gap-10 px-5 pt-10 pb-8 md:grid-cols-[minmax(0,5fr)_minmax(0,9fr)] md:gap-[3rem] md:px-[1.25rem] md:pt-[3rem]">
        {/* Monogram slab */}
        <div className="flex flex-row items-end justify-between gap-6 md:min-h-[58rem] md:flex-col md:items-start md:justify-between">
          <p className="display text-[clamp(32px,4vw,56px)]">{BRAND.name}</p>
          <Monogram className="h-40 w-auto text-ink md:h-[42rem] md:w-full" />
        </div>

        <div className="min-w-0">
          {/* Row 1: showroom skyline */}
          <div className="relative flex h-40 items-end justify-between border-b border-ink px-[4%] text-ink md:h-[15rem]">
            <Sofa className="h-[60%] w-auto" />
            <FloorLamp className="h-[92%] w-auto" />
            <LoungeChair className="hidden h-[72%] w-auto sm:block" />
          </div>

          {/* Row 2: addresses */}
          <div className="relative grid gap-8 border-b border-ink py-10 sm:grid-cols-3 md:px-[8%] md:py-[4.5rem]">
            <address className="not-italic">
              <h2 className="mb-3 text-[1.35rem] font-normal leading-tight">Atelier</h2>
              <p className="text-[15px] leading-relaxed">
                12 Placeholder Lane
                <br />
                Your City
                <br />
                <a href="mailto:hello@example.com" className="hover:underline underline-offset-4">hello@example.com</a>
                <br />
                +00 000 000 000
              </p>
            </address>
            <div>
              <h2 className="mb-3 text-[1.35rem] font-normal leading-tight">Workshop</h2>
              <p className="text-[15px] leading-relaxed">
                Made to order, by hand.
                <br />
                Lead time 8 to 12 weeks.
                <br />
                Delivered and placed in your home.
              </p>
            </div>
            <div>
              <h2 className="mb-3 text-[1.35rem] font-normal leading-tight">Visit</h2>
              <p className="text-[15px] leading-relaxed">
                By appointment
                <br />
                Tuesday to Saturday
                <br />
                <Link href="/contact" className="hover:underline underline-offset-4">Book a viewing</Link>
              </p>
            </div>
          </div>

          {/* Row 3: navigation */}
          <div className="relative grid gap-8 border-b border-ink pt-10 md:min-h-[17rem] md:grid-cols-[1fr_auto] md:px-[8%]">
            <div className="flex flex-col gap-10 pb-2 sm:flex-row sm:gap-16 md:pb-[2.5rem]">
              <nav aria-label="Footer">
                <ul>
                  {NAV.map((n) => (
                    <li key={n.href}>
                      <Link href={n.href} className="focus-ring -mx-2 inline-flex min-h-11 items-center px-2 text-[1.6rem] leading-tight hover:underline underline-offset-4">
                        {n.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="grid grid-cols-2 gap-x-10 text-[15px]">
                <ul>
                  {COLLECTIONS.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/collections?collection=${c.slug}`} className={link}>{c.name}</Link>
                    </li>
                  ))}
                </ul>
                <ul>
                  {featured.slice(0, 3).map((p) => (
                    <li key={p.slug}>
                      <Link href={`/products/${p.slug}`} className={link}>{p.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex h-36 items-end justify-end gap-8 text-ink md:h-full md:min-h-[11rem]">
              <Vase className="hidden h-[55%] w-auto sm:block" />
              <SideTable className="h-[78%] w-auto" />
            </div>
          </div>

          {/* Row 4: base */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-8 text-[13px]">
            <ul className="flex items-center gap-2">
              {[
                ["Instagram", "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01"],
                ["Email", "M3 6h18v12H3ZM3 7l9 7 9-7"],
              ].map(([label, d]) => (
                <li key={label}>
                  <a
                    href={label === "Email" ? "mailto:hello@example.com" : "#"}
                    aria-label={label}
                    className="focus-ring flex size-11 items-center justify-center rounded-full"
                  >
                    <span className="flex size-8 items-center justify-center rounded-full bg-ink text-paper">
                      <svg viewBox="0 0 24 24" aria-hidden className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d={d} />
                      </svg>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-muted">© {BRAND.name}. Placeholder content.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
