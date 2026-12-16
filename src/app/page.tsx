import Link from "next/link";
import { BRAND, COLLECTIONS, PRODUCTS } from "@/lib/data";
import { Words } from "@/components/Words";
import { ProductTile } from "@/components/ProductTile";

const FEATURED = ["sela-sofa", "kora-sideboard", "dune-coffee-table", "tola-lounge-chair"];

export default function Home() {
  const featured = FEATURED.map((s) => PRODUCTS.find((p) => p.slug === s)!);

  return (
    <div className="px-5 pt-24 md:px-[1.25rem] md:pt-[8rem]">
      {/* Hero */}
      <section className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-[1.25rem]">
        <div>
          <p className="label text-muted">({BRAND.tagline})</p>
          <h1 className="display mt-6 text-[clamp(46px,7.4vw,9rem)]">
            <span className="reveal-line">
              <span>Furniture made</span>
            </span>
            <span className="reveal-line">
              <span style={{ ["--d" as string]: "120ms" }}>for <span className="serif">your</span> home.</span>
            </span>
          </h1>
        </div>
        <div className="flex max-w-lg flex-col justify-end gap-8 lg:px-[3rem]">
          <p className="text-[17px] text-muted">
            Calm, sculptural pieces in solid walnut, honed stone and heavy
            linen. Each one is made to order and adjusted to the room it is
            going to.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/collections"
              className="focus-ring magnetic inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-[15px] text-paper transition hover:opacity-85"
            >
              Explore the collection <span aria-hidden className="pill-arrow">→</span>
            </Link>
            <Link
              href="/about"
              className="focus-ring magnetic inline-flex items-center rounded-full border border-line px-7 py-3.5 text-[15px] transition-colors duration-500 hover:border-ink"
            >
              Our story
            </Link>
          </div>
        </div>
      </section>

      {/* Photo */}
      <section className="mt-14 md:mt-[4rem] sd-clip">
        <Link
          href="/products/sela-sofa"
          className="focus-ring sd-parent group relative block w-full aspect-[4/5] overflow-hidden spot rounded-[9px] border border-line transition-colors duration-500 hover:border-ink sm:aspect-[4/3] lg:aspect-[16/8] lg:max-h-[calc(100svh-7rem)]"
          aria-label="Sela Sofa, Linen and Walnut"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/products/rooms/sela-sofa.webp"
            alt="The Sela Sofa in linen and walnut, in a softly lit room"
            className="sd-par absolute inset-x-0 -top-[6%] h-[112%] w-full object-cover object-[50%_55%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-3 right-3 flex h-9 translate-y-2 items-center gap-2 rounded-[3px] bg-ink px-3 text-[12px] font-medium text-paper opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
            explore
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
              <path d="M2 10 10 2M4 2h6v6" />
            </svg>
          </span>
        </Link>
        <p className="label mt-3 text-muted"><span className="text-bronze">(New)</span> Sela Sofa, Linen &amp; Walnut</p>
      </section>

      {/* Statement */}
      <section className="mt-24 grid gap-8 md:mt-[9rem] lg:grid-cols-[1.25fr_1fr] lg:gap-[1.25rem]">
        <p className="label text-muted">(Philosophy)</p>
        <p className="display sd-words text-[clamp(28px,3.4vw,4rem)] leading-[1.05] lg:px-[3rem]">
          <Words text="Fewer, better things. Pieces that are quiet in shape, generous in scale and honest about how they are made." />
        </p>
      </section>

      {/* Featured */}
      <section className="mt-24 md:mt-[9rem]">
        <div className="sd-rise mb-8 flex items-baseline justify-between border-t border-line pt-8">
          <p className="label text-muted">(Selected pieces)</p>
          <Link href="/collections" className="focus-ring label u-link">
            View all →
          </Link>
        </div>
        <ul className="grid grid-cols-1 gap-5 min-[540px]:grid-cols-2 lg:grid-cols-4 lg:gap-[1.25rem]">
          {featured.map((p, i) => (
            <li key={p.slug} className="sd-rise" style={{ ["--i" as string]: i }}>
              <ProductTile product={p} />
            </li>
          ))}
        </ul>
      </section>

      {/* Collections */}
      <section className="mt-24 md:mt-[9rem]">
        <p className="sd-rise label mb-8 border-t border-line pt-8 text-muted">(Collections)</p>
        <ul>
          {COLLECTIONS.map((c) => (
            <li key={c.slug} className="sd-rise border-b border-line first:border-t-0">
              <Link
                href={`/collections?collection=${c.slug}`}
                className="focus-ring group grid items-baseline gap-2 py-6 md:grid-cols-[1.25fr_1fr] md:gap-[1.25rem] md:py-[2rem]"
              >
                <span className="display text-[clamp(30px,4vw,5rem)] transition-transform duration-500 ease-out group-hover:translate-x-3">
                  {c.name}
                </span>
                <span className="flex items-center justify-between gap-6 text-muted lg:px-[3rem]">
                  <span className="max-w-xs text-[15px]">{c.description}</span>
                  <span aria-hidden className="text-ink transition-transform duration-500 group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Closing */}
      <section className="mt-24 pb-8 md:mt-[9rem]">
        <p className="label text-muted">(Contact)</p>
        <h2 className="sd-rise display mt-6 max-w-[16ch] text-[clamp(44px,8vw,9rem)]">
          Let’s talk about <span className="serif">your</span> home.
        </h2>
        <Link
          href="/contact"
          className="focus-ring mt-10 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-[15px] text-paper transition hover:opacity-85"
        >
          Get in touch <span aria-hidden className="pill-arrow">→</span>
        </Link>
      </section>
    </div>
  );
}
