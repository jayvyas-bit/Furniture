/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { BRAND, PRODUCTS } from "@/lib/data";

// Dappled leaf shadow falling from the top of the room: x, y (% of hero), size (rem), rotation, delay.
const LEAVES: [number, number, number, number, number][] = [
  [4, 4, 9, -30, 0], [11, 16, 7, 20, 1.2], [18, 2, 11, 35, 0.6], [26, 14, 8, -15, 2],
  [34, 3, 10, 50, 0.3], [42, 12, 7, -40, 1.6], [52, 1, 12, 25, 0.9], [60, 15, 8, -25, 2.4],
  [68, 4, 11, 40, 0.5], [76, 13, 7, -35, 1.8], [84, 2, 10, 15, 1.1], [92, 12, 9, -20, 2.2],
  [97, 5, 8, 45, 0.7],
];

export function AboutHero() {
  const chair = PRODUCTS.find((p) => p.slug === "tola-lounge-chair")!;
  const card = PRODUCTS.find((p) => p.slug === "dune-coffee-table")!;

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden" aria-labelledby="about-hero-title">
      {/* Dappled light */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[55%] opacity-[0.15]" style={{ filter: "blur(2.2rem)" }}>
        {LEAVES.map(([x, y, size, rot, d], i) => (
          <span
            key={i}
            className="hero-leaf absolute block bg-ink"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: `${size * 1.3}rem`,
              height: `${size * 0.7}rem`,
              borderRadius: "0 100% 0 100%",
              rotate: `${rot}deg`,
              animationDelay: `-${d * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Wordmark, with the chair standing in front of it */}
      <div className="relative flex flex-1 items-center justify-center px-5 pt-24 pb-[22vh] md:pt-0 md:pb-[20vh]">
        <p
          aria-hidden
          className="reveal-line display select-none text-[24vw] md:text-[min(21vw,36svh)] leading-[0.82] tracking-[-0.06em]"
        >
          <span>{BRAND.name}</span>
        </p>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col items-center">
        <div className="reveal-card relative z-10 -mb-[0.4rem] w-[66vw] md:-mb-[0.5rem] md:w-[min(38vw,62svh)]" style={{ ["--d" as string]: "250ms" }}>
          <img
            aria-hidden
            alt=""
            src={chair.image!.replace("/products/", "/products/shadows/")}
            draggable={false}
            className="absolute left-0 top-0 block h-auto w-full max-w-none select-none"
          />
          <img
            src={chair.image}
            alt={`${chair.name} standing on a travertine plinth`}
            width={Math.round(chair.ratio * 1000)}
            height={1000}
            draggable={false}
            className="relative block h-auto w-full select-none"
          />
        </div>
        {/* Honed stone plinth */}
        <div
          aria-hidden
          className="hero-stone h-[5.5rem] w-[78vw] rounded-t-[9px] md:h-[9rem] md:w-[44vw]"
        />
      </div>

      {/* Bottom left: line + scroll cue */}
      <div className="absolute left-5 top-24 z-20 md:top-auto w-[min(16rem,60vw)] md:bottom-[2rem] md:left-[1.25rem] md:w-[19rem]">
        <h1 id="about-hero-title" className="text-[1.6rem] font-light leading-[1.1] tracking-[-0.03em] md:text-[1.75rem]">
          Made slowly, to be kept.
        </h1>
        <div className="mt-4 border-t border-ink pt-3 text-[14px]">
          <a href="#about-intro" className="focus-ring hover:underline underline-offset-4">
            How we make it <span aria-hidden>↓</span>
          </a>
        </div>
      </div>

      {/* Bottom right: invitation card */}
      <Link
        href="/contact"
        className="focus-ring group absolute bottom-6 right-5 z-20 hidden w-[20rem] overflow-hidden rounded-[9px] sm:block md:bottom-[2rem] md:right-[1.25rem] md:w-[17rem]"
      >
        <img
          src={card.room ?? card.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <span aria-hidden className="absolute inset-0 bg-black/40" />
        <span className="relative flex min-h-[11rem] flex-col justify-between p-4 text-[15px] leading-snug text-white">
          <span>Come and see the pieces in a real room.</span>
          <span className="inline-flex w-fit rounded-full bg-paper px-4 py-2 text-[12px] font-normal uppercase tracking-[0.06em] text-ink">
            Book a viewing
          </span>
        </span>
      </Link>
    </section>
  );
}
