/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "@/lib/data";
import { Words } from "@/components/Words";
import { AboutHero } from "@/components/AboutHero";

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

const MATERIALS = [
  {
    name: "Walnut",
    img: "/about/walnut.webp",
    note: "Slow-grown, hand-selected boards. Oiled, never lacquered, so it deepens with age.",
  },
  {
    name: "Stone",
    img: "/about/stone.webp",
    note: "Honed travertine with a soft, quiet grain. Each slab is cut and matched in the studio.",
  },
  {
    name: "Linen",
    img: "/about/linen.webp",
    note: "Heavy, textured weaves in warm neutrals. Loose-woven, breathable and made to be lived on.",
  },
];

const PRINCIPLES = [
  ["Fewer, better", "A calmer home has fewer things in it, chosen well."],
  ["Honest making", "Visible joinery, oiled finishes, nothing hidden."],
  ["Made to be kept", "Repairable, refinishable, built to be passed on."],
];

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <div className="px-5 md:px-[1.25rem]">
        {/* Intro */}
        <section id="about-intro" className="mt-20 grid scroll-mt-24 gap-10 md:mt-[8rem] lg:grid-cols-[1.25fr_1fr] lg:gap-[1.25rem]">
          <p className="label text-muted">(The atelier)</p>
          <div className="lg:px-[3rem]">
            <p className="max-w-md text-[17px] text-muted">
              {BRAND.name} is a small atelier making furniture and decor to
              order. We design calm, sculptural pieces in solid wood, stone and
              linen, and adjust each one to the home it is going to.
            </p>
          </div>
        </section>

        {/* Principles */}
        <section className="mt-16 md:mt-[6rem]">
          <h2 className="sd-rise display sd-words max-w-[22ch] text-[clamp(30px,4.2vw,5.4rem)] leading-[1.02]">
            <Words text="We believe a home is calmer with fewer, better things." />
          </h2>
          <ul className="mt-14 grid gap-8 border-t border-line pt-8 md:grid-cols-3 md:gap-[1.25rem]">
            {PRINCIPLES.map(([t, b], i) => (
              <li key={t} className="sd-rise" style={{ ["--i" as string]: i }}>
                <p className="label text-muted">(0{i + 1})</p>
                <h3 className="mt-3 text-[22px] font-light tracking-[-0.03em]">{t}</h3>
                <p className="mt-2 max-w-xs text-[15px] text-muted">{b}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Process: sticky image, scrolling steps */}
        <section className="mt-24 grid gap-10 md:mt-[9rem] lg:grid-cols-[1fr_1.1fr] lg:gap-[1.25rem]">
          <div className="lg:sticky lg:top-[8rem] lg:self-start">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[9px] border border-line lg:aspect-auto lg:h-[calc(100svh-12rem)]">
              <img
                src="/about/bed.webp"
                alt="A made-to-order bed in a quiet bedroom"
                width={1000}
                height={1250}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <p className="label mt-3 text-muted">(From drawing to the room)</p>
          </div>
          <div>
            <h2 className="label mb-8 border-t border-line pt-8 font-normal text-muted">(How we work)</h2>
            <ol>
              {PROCESS.map((s) => (
                <li key={s.n} className="sd-rise border-b border-line py-8 md:py-[3rem]">
                  <div className="flex items-baseline gap-6">
                    <span className="label text-muted">({s.n})</span>
                    <h3 className="display text-[clamp(36px,4.6vw,6rem)]">{s.title}</h3>
                  </div>
                  <p className="mt-4 max-w-md text-[17px] text-muted lg:ml-[3.2rem]">{s.body}</p>
                </li>
              ))}
            </ol>
            <p className="label mt-6 text-muted">(Typically 10 to 14 weeks, from approved drawing to delivery)</p>
          </div>
        </section>

        {/* Materials: close-up crops */}
        <section className="mt-24 md:mt-[9rem]">
          <h2 className="label mb-8 font-normal text-muted">(Materials)</h2>
          <ul className="grid gap-8 md:grid-cols-3 md:gap-[1.25rem]">
            {MATERIALS.map((m, i) => (
              <li key={m.name} className="sd-rise" style={{ ["--i" as string]: i }}>
                <div className="group relative aspect-[3/2] overflow-hidden rounded-[9px] border border-line transition-colors duration-500 hover:border-ink">
                  <img
                    src={m.img}
                    alt={`${m.name}, close up`}
                    width={1148}
                    height={766}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="mt-3 text-[18px] font-light tracking-[-0.03em]">{m.name}</h3>
                <p className="mt-1 max-w-sm text-[15px] text-muted">{m.note}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Visit */}
        <section className="mt-24 grid items-end gap-10 md:mt-[9rem] lg:grid-cols-[1.25fr_1fr] lg:gap-[1.25rem]">
          <div className="sd-clip">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[9px] border border-line">
              <img
                src="/about/round-table.webp"
                alt="A round dining table in the showroom"
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:px-[3rem]">
            <p className="label text-muted">(Visit)</p>
            <h2 className="display mt-4 text-[clamp(32px,3.6vw,4.4rem)]">
              See the pieces in a <span className="serif">real</span> room.
            </h2>
            <p className="mt-4 max-w-sm text-[15px] text-muted">
              By appointment, with tea and no pressure. Bring a photo of your space.
            </p>
            <Link
              href="/contact?intent=viewing"
              className="focus-ring magnetic mt-8 inline-flex min-h-11 items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-[15px] text-paper transition hover:opacity-85"
            >
              Book a viewing
            </Link>
          </div>
        </section>

        {/* Closing */}
        <section className="mt-24 pb-8 md:mt-[9rem]">
          <p className="label text-muted">(Contact)</p>
          <h2 className="display mt-6 max-w-[16ch] text-[clamp(44px,8vw,9rem)]">
            Let’s talk about your home.
          </h2>
          <Link
            href="/contact"
            className="focus-ring magnetic mt-10 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-[15px] text-paper transition hover:opacity-85"
          >
            Get in touch
          </Link>
        </section>
      </div>
    </>
  );
}
