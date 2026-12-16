"use client";

import { useCallback, useEffect, useRef } from "react";
import type { Collection, Product } from "@/lib/data";
import { artScale, ProductArt } from "./ProductArt";

// Palmer-style collection card: a square outlined frame holding a horizontally
// draggable row of the collection's pieces. Hover reveals a dark "explore →"
// button (top right) and a "Drag for more" hint (bottom right).
export function CollectionCard({
  collection,
  products,
  onExplore,
}: {
  collection: Collection;
  products: Product[];
  onExplore: (slug: string) => void;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const x = useRef(0);
  const vel = useRef(0);
  const raf = useRef(0);
  const press = useRef<{ id: number; x: number } | null>(null);
  const moved = useRef(false);

  const limit = useCallback(() => {
    const el = frame.current;
    if (!el) return 0;
    // item = 80% of the frame, gap = 20%
    return -(products.length - 1) * el.clientWidth;
  }, [products.length]);

  const apply = useCallback(() => {
    const min = limit();
    // Rubber-band slightly past the ends, never further.
    x.current = Math.max(min - 60, Math.min(60, x.current));
    if (track.current)
      track.current.style.transform = `translate3d(${x.current}px,0,0)`;
  }, [limit]);

  const settle = useCallback(() => {
    const min = limit();
    const step = () => {
      vel.current *= 0.93;
      x.current += vel.current;
      const over =
        x.current > 0 ? x.current : x.current < min ? x.current - min : 0;
      if (over) {
        x.current -= over * 0.18; // spring back into range
        vel.current *= 0.6;
      }
      apply();
      if (Math.abs(vel.current) > 0.15 || Math.abs(over) > 0.5) {
        raf.current = requestAnimationFrame(step);
      }
    };
    raf.current = requestAnimationFrame(step);
  }, [apply, limit]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const onDown = (e: React.PointerEvent) => {
    cancelAnimationFrame(raf.current);
    press.current = { id: e.pointerId, x: e.clientX };
    vel.current = 0;
    moved.current = false;
  };
  const onMove = (e: React.PointerEvent) => {
    const p = press.current;
    if (!p) return;
    if (!moved.current) {
      if (Math.abs(e.clientX - p.x) < 5) return;
      moved.current = true;
      frame.current?.setPointerCapture(p.id);
    }
    const dx = e.clientX - p.x;
    p.x = e.clientX;
    vel.current = dx;
    x.current += dx;
    apply();
  };
  const onUp = () => {
    if (!press.current) return;
    press.current = null;
    if (moved.current) settle();
  };

  const n = products.length;

  return (
    <article className="group">
      <div
        ref={frame}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="relative aspect-square cursor-grab touch-pan-y select-none overflow-hidden spot rounded-[9px] border border-line md:rounded-[0.75rem] active:cursor-grabbing"
        aria-label={`${collection.name}, ${n} ${n === 1 ? "product" : "products"}`}
      >
        <div
          ref={track}
          className="absolute inset-y-0 left-0 flex items-center will-change-transform"
          style={{ paddingLeft: "10%", gap: "20%" }}
        >
          {products.map((p) => (
            <div
              key={p.slug}
              className="relative flex aspect-square w-[80%] shrink-0 items-center justify-center"
            >
              <div style={{ width: `${artScale(p) * 90}%` }}>
                <ProductArt product={p} bare />
              </div>
            </div>
          ))}
        </div>

        {/* explore: text cell + arrow cell, top right. Slides down from above the
            frame on card hover; letters roll up on button hover (Palmer). */}
        <button
          type="button"
          onClick={() => onExplore(collection.slug)}
          onPointerDown={(e) => e.stopPropagation()}
          className="focus-ring group/btn absolute right-[18px] top-[18px] flex -translate-y-[160%] text-[14px] font-medium text-paper transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 focus-visible:translate-y-0 md:right-[1.25rem] md:top-[1.25rem] md:text-[1rem]"
        >
          <span className="flex h-[43px] items-center rounded-[3.6px] bg-ink px-[14px] md:h-[3rem] md:rounded-[0.25rem] md:px-[1rem]">
            <span
              aria-hidden
              className="relative flex h-[1.4em] overflow-hidden leading-[1.4]"
            >
              {"explore".split("").map((ch, i) => (
                <span
                  key={i}
                  className="relative inline-block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-full"
                  style={{ transitionDelay: `${i * 18}ms` }}
                >
                  {ch}
                  <span className="absolute left-0 top-full">{ch}</span>
                </span>
              ))}
            </span>
            <span className="sr-only">explore</span>
          </span>
          <span className="grid h-[43px] w-[43px] place-items-center rounded-[3.6px] bg-ink md:h-[3rem] md:w-[3rem] md:rounded-[0.25rem]">
            <svg
              width="12"
              height="8"
              viewBox="0 0 12 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              aria-hidden
              className="-rotate-90"
            >
              <path d="M1 1l5 5 5-5" />
            </svg>
          </span>
        </button>

        {n > 1 && (
          <span className="pointer-events-none absolute bottom-[15px] right-[15px] flex translate-y-12 items-center gap-[6px] rounded-full px-2 py-[6px] text-[14px] font-light opacity-0 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 md:text-[1rem]">
            <svg
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              aria-hidden
            >
              <path d="M7.5 1v13M1 7.5h13M7.5 1 5.8 2.7M7.5 1l1.7 1.7M7.5 14l-1.7-1.7M7.5 14l1.7-1.7M1 7.5l1.7-1.7M1 7.5l1.7 1.7M14 7.5l-1.7-1.7M14 7.5l-1.7 1.7" />
            </svg>
            Drag for more
          </span>
        )}
      </div>

      <div className="mt-2.5 md:mt-[1rem] flex items-baseline justify-between gap-4 text-[18px] md:text-[1.5rem] leading-[1.4]">
        <h3 className="font-[350] tracking-[-0.03em]">{collection.name}</h3>
        <span className="font-[350]">
          {n} {n === 1 ? "Product" : "Products"}
        </span>
      </div>
    </article>
  );
}
