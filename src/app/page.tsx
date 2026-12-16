import Link from "next/link";
import { BRAND, COLLECTIONS, PRODUCTS, type Product } from "@/lib/data";

const bySlug = (s: string) => PRODUCTS.find((p) => p.slug === s)!;

// Three pieces shown whole, staggered like a gallery wall.
const SELECTED: { slug: string; offset: string }[] = [
  { slug: "halden-sectional", offset: "" },
  { slug: "kora-sideboard", offset: "md:mt-[7rem]" },
  { slug: "dune-coffee-table", offset: "md:mt-[3rem]" },
];

// One tightly framed piece per collection.
const COLLECTION_PIECE: Record<string, { slug: string; focus: string }> = {
  "stone-walnut": { slug: "monte-side-table", focus: "50% 46%" },
  "linen-walnut": { slug: "tola-lounge-chair", focus: "50% 60%" },
  "walnut-studio": { slug: "arden-dining-table", focus: "50% 38%" },
};

const FACTS: [string, string][] = [
  ["Made to order", "Every piece, by hand"],
  ["10 to 14 weeks", "From drawing to delivery"],
  ["Three materials", "Walnut, stone and linen"],
  ["Placed in your home", "Delivered and set by us"],
];

// The three materials, shown in the room photographs at their natural ratio.
const CRAFT: { slug: string; name: string; text: string }[] = [
  { slug: "kora-sideboard", name: "Solid walnut", text: "Quarter-sawn and matched by eye, so the grain runs across every door." },
  { slug: "dune-coffee-table", name: "Honed travertine", text: "Set flush into the walnut by hand, then finished until the join disappears." },
  { slug: "halden-sectional", name: "Heavy linen", text: "Woven for weight, cut to the frame and stitched in our own workshop." },
];

function Photo({ p, className = "" }: { p: Product; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={p.room!}
      alt={`${p.name} in a styled room`}
      loading="lazy"
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );
}

export default function Home() {
  const hero = bySlug("sela-sofa");

  return (
    <div className="px-5 pt-24 md:px-[1.25rem] md:pt-[8rem]">
      {/* Hero: headline left, one tall photograph right */}
      <section className="grid gap-10 lg:min-h-[calc(100svh-9rem)] lg:grid-cols-[1.1fr_1fr] lg:gap-[1.25rem]">
        <div className="flex flex-col justify-between gap-12 lg:pb-2">
          <div>
            <p className="label text-muted">({BRAND.tagline})</p>
            <h1 className="display mt-6 text-[clamp(30px,9vw,48px)] leading-[0.95] md:text-[clamp(52px,8.4vw,10.5rem)] md:leading-[0.92]">
              <span className="reveal-line max-md:!inline-block max-md:!pr-[0.25em]">
                <span className="max-md:!inline-block">Furniture</span>
              </span>
              <span className="reveal-line max-md:!inline-block">
                <span className="max-md:!inline-block" style={{ ["--d" as string]: "120ms" }}>made for</span>
              </span>
              <span className="reveal-line">
                <span style={{ ["--d" as string]: "240ms" }}>
                  <span className="serif">your</span> home.
                </span>
              </span>
            </h1>
          </div>
          <div className="flex flex-col gap-8">
            <p className="text-[17px] text-muted">
              <span className="lg:block lg:whitespace-nowrap">Calm, sculptural pieces in solid walnut, honed stone and heavy linen. </span>
              <span className="lg:block lg:whitespace-nowrap">Each one is made to order and adjusted to the room it is going to.</span>
            </p>
            <div>
              <Link
                href="/collections"
                className="focus-ring magnetic inline-flex min-h-11 items-center gap-3 rounded-full bg-ink px-7 text-[15px] text-paper transition hover:opacity-85"
              >
                Explore the collection
              </Link>
            </div>
          </div>
        </div>

        <Link
          href={`/products/${hero.slug}`}
          aria-label={`${hero.name}, ${hero.materials.join(" and ")}`}
          className="focus-ring group relative isolate block aspect-[4/5] overflow-hidden rounded-[9px] lg:aspect-auto"
        >
          <Photo p={hero} className="transform-gpu [backface-visibility:hidden] transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.03]" />
          <span className="absolute bottom-4 left-4 text-[13px] text-white">
            <span className="rounded-full bg-black/35 px-3 py-1.5 backdrop-blur-sm">
              <span className="text-[#e8c9a0]">(New)</span> {hero.name}
            </span>
          </span>
        </Link>
      </section>

      {/* Facts: quiet and factual */}
      <section className="mt-20 md:mt-[7rem]">
        <ul className="sd-rise grid grid-cols-2 border-y border-line md:grid-cols-4">
          {FACTS.map(([a, b], i) => (
            <li
              key={a}
              className={`flex flex-col justify-between gap-10 py-6 pr-4 md:gap-[4.5rem] md:py-8 md:pr-6 ${
                i % 2 === 1 ? "pl-4 max-md:border-l max-md:border-line" : ""
              } ${i >= 2 ? "max-md:border-t max-md:border-line" : ""} ${
                i > 0 ? "md:border-l md:border-line md:pl-6" : ""
              }`}
            >
              <p className="label text-muted">(0{i + 1})</p>
              <div>
                <p className="display text-[clamp(22px,2.3vw,2.8rem)] leading-[1]">{a}</p>
                <p className="label mt-3 text-muted">({b})</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Selected pieces: three whole rooms, staggered */}
      <section className="mt-24 md:mt-[9rem]">
        <div className="sd-rise mb-10 flex items-baseline justify-between">
          <p className="label text-muted">(Selected pieces)</p>
          <p className="label text-muted">03</p>
        </div>
        <ul className="grid gap-10 md:grid-cols-3 md:gap-[1.25rem]">
          {SELECTED.map(({ slug, offset }, i) => {
            const p = bySlug(slug);
            return (
              <li key={slug} className={`sd-rise ${offset}`} style={{ ["--i" as string]: i }}>
                <Link href={`/products/${p.slug}`} className="focus-ring group block">
                  <div className="relative isolate aspect-[4/5] overflow-hidden rounded-[9px]">
                    <Photo p={p} className="transform-gpu [backface-visibility:hidden] transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.03]" />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-4 text-[18px] leading-[1.4]">
                    <h2 className="font-light tracking-[-0.03em]">{p.name}</h2>
                    <span className="label u-link">View →</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Craft: the materials up close */}
      <section className="mt-24 md:mt-[9rem]">
        <p className="sd-rise label mb-6 border-t border-line pt-8 text-muted">(Craft)</p>
        <h2 className="sd-rise display max-w-[18ch] text-[clamp(40px,6.4vw,7.5rem)]">
          Cut, joined and finished <span className="serif">by hand.</span>
        </h2>
        <ul className="mt-12 grid gap-10 md:mt-[5rem] md:grid-cols-3 md:gap-[1.25rem]">
          {CRAFT.map((c, i) => {
            const p = bySlug(c.slug);
            return (
              <li key={c.name} className="sd-rise" style={{ ["--i" as string]: i }}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[9px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.room!}
                    alt={`${c.name}, close up`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <h3 className="mt-4 text-[22px] font-light tracking-[-0.03em]">{c.name}</h3>
                <p className="mt-2 max-w-[34ch] text-[15px] text-muted">{c.text}</p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Collections: one detail per family */}
      <section className="mt-24 md:mt-[9rem]">
        <p className="sd-rise label mb-10 border-t border-line pt-8 text-muted">(Collections)</p>
        <ul className="grid gap-10 md:grid-cols-3 md:gap-[1.25rem]">
          {COLLECTIONS.map((c, i) => {
            const pick = COLLECTION_PIECE[c.slug];
            const p = bySlug(pick.slug);
            return (
              <li key={c.slug} className="sd-rise" style={{ ["--i" as string]: i }}>
                <Link href={`/collections?collection=${c.slug}`} className="focus-ring group block">
                  <div className="relative isolate aspect-[4/5] overflow-hidden rounded-[9px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.room!}
                      alt={`${c.name}: ${p.name}`}
                      loading="lazy"
                      style={{ objectPosition: pick.focus }}
                      className="absolute inset-0 h-full w-full object-cover transform-gpu [backface-visibility:hidden] transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-6">
                    <div>
                      <h2 className="display text-[clamp(28px,2.8vw,3.4rem)]">{c.name}</h2>
                      <p className="mt-2 max-w-[22ch] text-[15px] text-muted">{c.description}</p>
                    </div>
                    <span aria-hidden className="mt-2 transition-transform duration-500 group-hover:translate-x-1">→</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Closing */}
      <section className="mt-24 border-t border-line pb-8 pt-8 md:mt-[9rem]">
        <p className="label text-muted">(Contact)</p>
        <div className="mt-10 grid gap-12 md:mt-16 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
          <h2 className="sd-rise display text-[clamp(44px,7.4vw,8.5rem)] leading-[0.98]">
            Tell us about
            <br />
            <span className="serif">your</span> room.
          </h2>
          <div className="sd-rise w-full max-w-[30rem] lg:pb-3 lg:justify-self-end">
            <p className="text-[clamp(16px,1.2vw,19px)] leading-relaxed text-muted">
              Share the space, the sizes and the finish you have in mind. We reply within two working days with a first drawing and a lead time.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="focus-ring magnetic inline-flex min-h-11 items-center rounded-full bg-ink px-7 text-[15px] text-paper transition hover:opacity-85"
              >
                Get in touch
              </Link>
              <Link
                href="/collections"
                className="focus-ring inline-flex min-h-11 items-center rounded-full border border-ink/25 px-7 text-[15px] transition hover:border-ink"
              >
                Browse collections
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
