import type { Metadata } from "next";
import Link from "next/link";
import { COLLECTIONS, MATERIAL_TONE, PRODUCTS, type Material } from "@/lib/data";
import { Words } from "@/components/Words";
import { artScale, ProductArt } from "@/components/ProductArt";

export const metadata: Metadata = {
  title: "About",
  description:
    "A small atelier making considered furniture to order, in solid wood, stone and linen.",
};

const PROCESS = [
  {
    n: "01",
    title: "Listen",
    body: "We start with your room, your light and how you live in it. Measurements, mood and a conversation, nothing rushed.",
  },
  {
    n: "02",
    title: "Draw",
    body: "Every piece is adjusted to fit: length, depth, height, wood, stone and fabric. You approve drawings before anything is cut.",
  },
  {
    n: "03",
    title: "Make",
    body: "Our makers build each piece by hand in small batches. Joinery is visible, finishes are oiled and edges are softened by eye.",
  },
  {
    n: "04",
    title: "Deliver",
    body: "White-glove delivery, placement and a care guide. We stay in touch long after it arrives.",
  },
];

const MATERIALS: { name: Material; note: string; piece: string }[] = [
  {
    name: "Walnut",
    piece: "kora-sideboard",
    note: "Slow-grown, hand-selected boards. Oiled, never lacquered, so it deepens with age.",
  },
  {
    name: "Stone",
    piece: "dune-coffee-table",
    note: "Honed travertine with a soft, quiet grain. Each slab is cut and matched in the studio.",
  },
  {
    name: "Linen",
    piece: "tola-lounge-chair",
    note: "Heavy, textured weaves in warm neutrals. Loose-woven, breathable and made to be lived on.",
  },
];

export default function AboutPage() {
  return (
    <div className="px-5 pt-24 md:px-[1.25rem] md:pt-[8rem]">
      {/* Intro */}
      <section className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-[1.25rem]">
        <div>
          <p className="label text-muted">(About)</p>
          <h1 className="display mt-6 text-[clamp(48px,9vw,11rem)]">
            <span className="reveal-line">
              <span>Made slowly,</span>
            </span>
            <span className="reveal-line">
              <span style={{ ["--d" as string]: "120ms" }}>to be kept.</span>
            </span>
          </h1>
        </div>
        <p className="max-w-md self-end text-[17px] text-muted lg:px-[3rem]">
          Aurelle is a small atelier making furniture and decor to order. We
          design calm, sculptural pieces in solid wood, stone and linen, and
          adjust each one to the home it is going to.
        </p>
      </section>

      {/* Image */}
      <section className="sd-clip mt-16 md:mt-[6rem]">
        <div className="sd-parent relative aspect-[4/5] overflow-hidden spot rounded-[9px] border border-line md:aspect-[16/8]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/products/rooms/sela-sofa.webp"
            alt="The Sela Sofa in linen and walnut, in a softly lit room"
            className="sd-par absolute inset-x-0 -top-[6%] h-[112%] w-full object-cover object-[50%_50%]"
          />
        </div>
        <p className="label mt-3 text-muted">(Sela Sofa, Linen &amp; Walnut)</p>
      </section>

      {/* Philosophy */}
      <section className="mt-24 grid gap-8 md:mt-[9rem] lg:grid-cols-[1.25fr_1fr] lg:gap-[1.25rem]">
        <p className="label text-muted">(Philosophy)</p>
        <p className="display sd-words text-[clamp(28px,3.4vw,4rem)] leading-[1.05] lg:px-[3rem]">
          <Words text="We believe a home is calmer with fewer, better things. Pieces that are quiet in shape, generous in scale and honest about how they are made." />
        </p>
      </section>

      {/* Process */}
      <section className="mt-24 md:mt-[9rem]">
        <p className="label mb-8 border-t border-line pt-8 text-muted">
          (How we work)
        </p>
        <ol className="grid gap-px">
          {PROCESS.map((s) => (
            <li
              key={s.n}
              className="sd-rise grid gap-3 border-b border-line py-8 md:grid-cols-[1.25fr_1fr] md:gap-[1.25rem] md:py-[2.5rem]"
            >
              <div className="flex items-baseline gap-6">
                <span className="label text-muted">({s.n})</span>
                <h2 className="display text-[clamp(32px,4.4vw,5.5rem)]">
                  {s.title}
                </h2>
              </div>
              <p className="max-w-md text-[17px] text-muted md:self-end lg:px-[3rem]">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Materials */}
      <section className="mt-24 md:mt-[9rem]">
        <p className="label mb-8 text-muted">(Materials)</p>
        <ul className="grid gap-5 md:grid-cols-3 md:gap-[1.25rem]">
          {MATERIALS.map((m) => {
            const piece = PRODUCTS.find((p) => p.slug === m.piece)!;
            return (
              <li key={m.name} className="sd-rise" style={{ ["--i" as string]: MATERIALS.indexOf(m) }}>
                <div className="group relative flex aspect-square items-center justify-center overflow-hidden spot rounded-[9px] border border-line transition-colors duration-500 hover:border-ink">
                  <div
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    style={{ width: `${artScale(piece) * 78}%` }}
                  >
                    <ProductArt product={piece} bare />
                  </div>
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-4 text-[18px] leading-[1.4]">
                  <h3 className="font-light tracking-[-0.03em]">{m.name}</h3>
                  <span
                    aria-hidden
                    className="h-4 w-4 rounded-full border border-line"
                    style={{ background: MATERIAL_TONE[m.name] }}
                  />
                </div>
                <p className="mt-1 max-w-sm text-[15px] text-muted">{m.note}</p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Collections */}
      <section className="mt-24 md:mt-[9rem]">
        <p className="label mb-8 border-t border-line pt-8 text-muted">
          (Collections)
        </p>
        <ul>
          {COLLECTIONS.map((c) => (
            <li key={c.slug} className="border-b border-line">
              <Link
                href={`/collections?collection=${c.slug}`}
                className="focus-ring group grid items-baseline gap-2 py-6 md:grid-cols-[1.25fr_1fr] md:gap-[1.25rem] md:py-[2rem]"
              >
                <span className="display flex items-center gap-5 text-[clamp(30px,4vw,5rem)] transition-transform duration-500 ease-out group-hover:translate-x-3">
                  {c.name}
                </span>
                <span className="flex items-center justify-between gap-6 text-muted lg:px-[3rem]">
                  <span className="max-w-xs text-[15px]">{c.description}</span>
                  <span
                    aria-hidden
                    className="text-ink transition-transform duration-500 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Closing */}
      <section className="mt-24 pb-8 md:mt-[9rem]">
        <p className="label text-muted">(Contact)</p>
        <h2 className="display mt-6 max-w-[16ch] text-[clamp(44px,8vw,9rem)]">
          Let’s talk about your home.
        </h2>
        <Link
          href="/contact"
          className="focus-ring mt-10 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-[15px] text-paper transition hover:opacity-85"
        >
          Get in touch <span aria-hidden>→</span>
        </Link>
      </section>
    </div>
  );
}
