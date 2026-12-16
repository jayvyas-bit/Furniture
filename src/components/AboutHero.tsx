/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { BRAND, PRODUCTS } from "@/lib/data";
import { ShowroomVideo } from "./ShowroomVideo";

// Dappled leaf shadow falling from the top of the room: x, y (% of hero), size (rem), rotation, delay.
const LEAVES: [number, number, number, number, number][] = [
  [4, 4, 9, -30, 0], [11, 16, 7, 20, 1.2], [18, 2, 11, 35, 0.6], [26, 14, 8, -15, 2],
  [34, 3, 10, 50, 0.3], [42, 12, 7, -40, 1.6], [52, 1, 12, 25, 0.9], [60, 15, 8, -25, 2.4],
  [68, 4, 11, 40, 0.5], [76, 13, 7, -35, 1.8], [84, 2, 10, 15, 1.1], [92, 12, 9, -20, 2.2],
  [97, 5, 8, 45, 0.7],
];

export function AboutHero() {
  const chair = PRODUCTS.find((p) => p.slug === "tola-lounge-chair")!;
  // A quiet looping film of the pieces in their rooms. To use a real video,
  // put it at public/videos/showroom.mp4 and swap the frames for <video autoPlay muted loop playsInline>.
  const film = ["dune-coffee-table", "kora-sideboard", "halden-sectional", "arden-dining-table"].map(
    (slug) => PRODUCTS.find((p) => p.slug === slug)!,
  );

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
        <div className="reveal-card relative z-10 mb-[calc(7svh+3.5rem)] w-[62vw] sm:mb-[7svh] sm:w-[66vw] md:mb-[5svh] md:w-[min(38vw,62svh)]" style={{ ["--d" as string]: "250ms" }}>
          <img
            aria-hidden
            alt=""
            src={chair.image!.replace("/products/", "/products/shadows/")}
            loading="eager"
            draggable={false}
            className="absolute left-0 top-0 block h-auto w-full max-w-none select-none"
          />
          <img
            src={chair.image}
            alt={`${chair.name} in walnut and linen`}
            width={Math.round(chair.ratio * 1000)}
            height={1000}
            draggable={false}
            loading="eager"
            fetchPriority="high"
            className="relative block h-auto w-full select-none"
          />
        </div>
      </div>

      {/* Bottom left: line + scroll cue */}
      <div className="absolute left-5 top-24 z-20 md:top-auto w-[min(16rem,60vw)] md:bottom-[2rem] md:left-[1.25rem] md:w-[19rem]">
        <h1 id="about-hero-title" className="text-[1.6rem] font-light leading-[1.1] tracking-[-0.03em] md:text-[1.75rem]">
          Made slowly, to be kept.
        </h1>
        <div className="mt-4 border-t border-ink pt-3 text-[14px]">
          <a href="#about-intro" className="focus-ring -my-3 inline-block py-3 hover:underline underline-offset-4">
            How we make it <span aria-hidden>↓</span>
          </a>
        </div>
      </div>

      {/* Mobile: the invitation card is hidden, so offer the booking directly */}
      <Link
        href="/contact?intent=viewing"
        className="focus-ring pointer-events-auto absolute bottom-6 left-1/2 z-20 inline-flex min-h-11 -translate-x-1/2 items-center gap-2 rounded-full bg-ink px-6 text-[14px] text-paper sm:hidden"
      >
        Book a viewing
      </Link>

      {/* Bottom right: invitation card */}
      <Link
        href="/contact"
        className="focus-ring group absolute bottom-6 right-5 z-20 hidden w-[20rem] overflow-hidden rounded-[9px] sm:block md:bottom-[2rem] md:right-[1.25rem] md:w-[17rem]"
      >
        {film.map((p, i) => (
          <img
            key={p.slug}
            src={p.room ?? p.image}
            alt=""
            loading="lazy"
            className="film-frame absolute inset-0 h-full w-full object-cover"
            style={{ animationDelay: `${i * 4}s` }}
          />
        ))}
        <ShowroomVideo />
        <span aria-hidden className="absolute inset-0 bg-black/55" />
        <span className="relative flex min-h-[14rem] flex-col justify-between gap-6 p-4 text-[15px] leading-snug text-white">
          <span className="flex items-center justify-between gap-3">
            <span className="label flex items-center gap-2 text-white/80">
              <span aria-hidden className="film-dot h-1.5 w-1.5 rounded-full bg-[#e8c9a0]" />
              (Showroom)
            </span>
          </span>
          <span>Come and see the pieces in a real room.</span>
          <span className="inline-flex w-fit rounded-full bg-paper px-4 py-2 text-[12px] font-normal uppercase tracking-[0.06em] text-ink">
            Book a viewing
          </span>
        </span>
      </Link>
    </section>
  );
}
