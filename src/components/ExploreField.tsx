"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PRODUCTS } from "@/lib/data";
import { artScale, ProductArt } from "./ProductArt";

// A draggable, endlessly wrapping field of products (Palmer's "experience view").
// The arrangement is one tile that repeats; we render 3x3 copies and wrap the
// pan offset so it never runs out.

const COLS = 5;
const CELL_W = 500;
const CELL_H = 480;
const ROWS = Math.ceil(PRODUCTS.length / COLS);
const BASE_W = 290; // on-screen width of the largest piece at zoom 1

const JITTER: [number, number][] = [
  [-60, 40],
  [50, -70],
  [-30, -20],
  [70, 60],
  [20, 70],
  [-70, -40],
  [40, 30],
  [-40, 60],
  [60, -50],
  [-20, -60],
  [30, 50],
  [-50, 20],
];

// k tightens the spacing on small screens so pieces don't float far apart.
function slot(i: number, k: number) {
  const [jx, jy] = JITTER[i % JITTER.length];
  return {
    x: k * (CELL_W / 2 + CELL_W * (i % COLS) + jx * 0.6),
    y: k * (CELL_H / 2 + CELL_H * Math.floor(i / COLS) + jy * 0.6),
  };
}

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 1.5;

export function ExploreField({ visible }: { visible: Set<string> }) {
  const wrap = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const zoomRef = useRef(1);
  const press = useRef<{ id: number; x: number; y: number } | null>(null);
  const moved = useRef(false);
  const vel = useRef({ x: 0, y: 0 });
  const raf = useRef(0);
  const tgt = useRef({ x: 0, y: 0 });
  const loopRaf = useRef(0);
  const introUntil = useRef(0);
  const tiles = useRef<
    {
      el: HTMLElement;
      x: number;
      y: number;
      w: number;
      h: number;
      on: boolean;
    }[]
  >([]);
  const [zoom, setZoomState] = useState(1);
  // null on the server and first render, then measured (avoids hydration mismatch).
  const k = useSyncExternalStore(
    () => () => {},
    () => (window.innerWidth < 768 ? 0.58 : 1),
    () => null,
  );
  const kk = k ?? 1;
  const TILE_W = COLS * CELL_W * kk;
  const TILE_H = ROWS * CELL_H * kk;
  const pieceK = kk < 1 ? 0.8 : 1;

  // Products pop in (scale 0 -> overshoot -> 1) as they enter the viewport and
  // reset to 0 once well outside it, as on Palmer.
  const reveal = useCallback(() => {
    const el = wrap.current;
    if (!el) return;
    const z = zoomRef.current;
    const W = el.clientWidth;
    const H = el.clientHeight;
    const intro = performance.now() < introUntil.current;
    for (const t of tiles.current) {
      const sx = pos.current.x + z * t.x;
      const sy = pos.current.y + z * t.y;
      const sw = z * t.w;
      const sh = z * t.h;
      const inView = sx + sw > 0 && sx < W && sy + sh > 0 && sy < H;
      if (inView && !t.on) {
        t.on = true;
        t.el.style.setProperty(
          "--pd",
          `${Math.round(Math.random() * (intro ? 1500 : 220))}ms`,
        );
        t.el.classList.add("on");
      } else if (
        t.on &&
        (sx + sw < -240 || sx > W + 240 || sy + sh < -240 || sy > H + 240)
      ) {
        t.on = false;
        t.el.classList.remove("on");
      }
    }
  }, []);

  const apply = useCallback(() => {
    const z = zoomRef.current;
    const pw = TILE_W * z;
    const ph = TILE_H * z;
    // Wrap into (-period, 0] so three copies always cover the screen.
    const wx = ((pos.current.x % pw) - pw) % pw;
    const wy = ((pos.current.y % ph) - ph) % ph;
    tgt.current.x += wx - pos.current.x;
    tgt.current.y += wy - pos.current.y;
    pos.current.x = wx;
    pos.current.y = wy;
    if (layer.current) {
      layer.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) scale(${z})`;
    }
    reveal();
  }, [reveal, TILE_W, TILE_H]);

  const centreOn = useCallback(
    (wx: number, wy: number) => {
      const el = wrap.current;
      if (!el) return;
      const z = zoomRef.current;
      pos.current = {
        x: el.clientWidth / 2 - z * wx,
        y: el.clientHeight / 2 - z * wy,
      };
      tgt.current = { ...pos.current };
      apply();
    },
    [apply],
  );

  const setZoom = useCallback(
    (next: number, commit = true) => {
      const el = wrap.current;
      if (!el) return;
      const z0 = zoomRef.current;
      const z1 = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, next));
      const cx = el.clientWidth / 2;
      const cy = el.clientHeight / 2;
      // Keep whatever is under the screen centre in place.
      pos.current = {
        x: cx - (cx - pos.current.x) * (z1 / z0),
        y: cy - (cy - pos.current.y) * (z1 / z0),
      };
      zoomRef.current = z1;
      if (commit) setZoomState(z1);
      tgt.current = { ...pos.current };
      apply();
    },
    [apply],
  );

  // Buttons glide to the new zoom instead of jumping.
  const zoomAnim = useRef(0);
  const glideZoom = useCallback(
    (next: number) => {
      cancelAnimationFrame(zoomAnim.current);
      const from = zoomRef.current;
      const to = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, next));
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setZoom(to);
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / 700);
        const e = 1 - Math.pow(1 - t, 4);
        setZoom(from + (to - from) * e, t === 1);
        if (t < 1) zoomAnim.current = requestAnimationFrame(tick);
      };
      zoomAnim.current = requestAnimationFrame(tick);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  // Start with the middle of the tile in the middle of the screen.
  useEffect(() => {
    if (k === null) return;
    // Intro: start zoomed out and ease in to the resting zoom (Palmer's load).
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const FROM = 0.55;
    const DURATION = 1700;
    zoomRef.current = reduce ? 1 : FROM;
    centreOn(TILE_W / 2, TILE_H / 2);
    if (!reduce) {
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / DURATION);
        const e = 1 - Math.pow(1 - t, 4); // easeOutQuart
        zoomRef.current = FROM + (1 - FROM) * e;
        centreOn(TILE_W / 2, TILE_H / 2);
        if (t < 1) raf.current = requestAnimationFrame(tick);
        else setZoomState(1);
      };
      raf.current = requestAnimationFrame(tick);
    }
    introUntil.current = performance.now() + 2200;
    // Eased follow: the field glides toward its target (Palmer's drag-easing).
    const follow = () => {
      const dx = tgt.current.x - pos.current.x;
      const dy = tgt.current.y - pos.current.y;
      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        pos.current.x += dx * 0.11;
        pos.current.y += dy * 0.11;
        apply();
      }
      loopRaf.current = requestAnimationFrame(follow);
    };
    loopRaf.current = requestAnimationFrame(follow);
    tiles.current = Array.from(
      layer.current?.querySelectorAll<HTMLElement>("[data-pop]") ?? [],
    ).map((el) => ({
      el,
      x: +el.dataset.x!,
      y: +el.dataset.y!,
      w: +el.dataset.w!,
      h: +el.dataset.h!,
      on: false,
    }));
    reveal();
    const onResize = () => apply();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf.current);
      cancelAnimationFrame(loopRaf.current);
    };
  }, [apply, centreOn, reveal, k, TILE_W, TILE_H]);

  // Trackpad / wheel pans; pinch (ctrl+wheel) zooms. Needs a non-passive listener.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.ctrlKey) {
        setZoom(zoomRef.current * Math.exp(-e.deltaY * 0.01));
      } else {
        tgt.current.x -= e.deltaX;
        tgt.current.y -= e.deltaY;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [apply, setZoom]);

  const onPointerDown = (e: React.PointerEvent) => {
    press.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
    vel.current = { x: 0, y: 0 };
    moved.current = false;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const p = press.current;
    if (!p) return;
    if (!moved.current) {
      if (Math.hypot(e.clientX - p.x, e.clientY - p.y) < 6) return;
      moved.current = true;
      // Capture only once we know it's a drag, so plain clicks still reach links.
      wrap.current?.setPointerCapture(p.id);
    }
    const dx = e.clientX - p.x;
    const dy = e.clientY - p.y;
    p.x = e.clientX;
    p.y = e.clientY;
    vel.current = { x: dx, y: dy };
    tgt.current.x += dx;
    tgt.current.y += dy;
  };

  const onPointerUp = () => {
    press.current = null;
    // A little throw past the release point, eased out by the follow loop.
    if (moved.current) {
      tgt.current.x += vel.current.x * 7;
      tgt.current.y += vel.current.y * 7;
    }
    // click fires right after pointerup; clear the flag after it.
    setTimeout(() => (moved.current = false), 0);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.target !== wrap.current) return;
    const step = 120;
    const d: Record<string, [number, number]> = {
      ArrowLeft: [step, 0],
      ArrowRight: [-step, 0],
      ArrowUp: [0, step],
      ArrowDown: [0, -step],
    };
    const v = d[e.key];
    if (v) {
      e.preventDefault();
      tgt.current.x += v[0];
      tgt.current.y += v[1];
    }
  };

  return (
    <>
      <div
        ref={wrap}
        role="region"
        aria-label="Product explorer. Drag to move around, or switch to grid view for a list."
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        className="view-in explore-field fixed inset-0 z-50 cursor-grab touch-none select-none overflow-hidden bg-paper outline-none active:cursor-grabbing"
      >
        <div
          ref={layer}
          className="absolute left-0 top-0 origin-top-left"
          style={{ width: TILE_W * 3, height: TILE_H * 3 }}
        >
          {k !== null && [0, 1, 2].flatMap((ty) =>
            [0, 1, 2].flatMap((tx) =>
              PRODUCTS.map((p, i) => {
                const s = slot(i, kk);
                const w = BASE_W * artScale(p) * 1.25 * pieceK;
                const primary = tx === 1 && ty === 1;
                const on = visible.has(p.slug);
                const h = w / p.ratio;
                const left = tx * TILE_W + s.x - w / 2;
                const top = ty * TILE_H + s.y - h / 2;
                return (
                  <Link
                    key={`${tx}-${ty}-${p.slug}`}
                    href={`/products/${p.slug}`}
                    draggable={false}
                    tabIndex={primary && on ? 0 : -1}
                    aria-hidden={primary ? undefined : true}
                    onFocus={() => {
                      if (primary) centreOn(TILE_W + s.x, TILE_H + s.y);
                    }}
                    onClick={(e) => {
                      if (moved.current) e.preventDefault();
                    }}
                    className={`group tile focus-ring absolute block transition-[opacity,transform] duration-500 ${
                      on ? "" : "pointer-events-none scale-90 opacity-[0.06]"
                    }`}
                    style={{
                      left,
                      top,
                      width: w,
                    }}
                  >
                    <div
                      data-pop
                      data-x={left}
                      data-y={top}
                      data-w={w}
                      data-h={h}
                      className="pop"
                    >
                      <div className="lift">
                        <ProductArt product={p} bare />
                      </div>
                    </div>
                    <span className="label cap pointer-events-none absolute left-1/2 top-full mt-5 whitespace-nowrap">
                      {p.name} <span className="text-muted">/ {p.type}</span>
                    </span>
                  </Link>
                );
              }),
            ),
          )}
        </div>
      </div>

      {/* Hint + zoom, bottom right */}
      <div className="intro-ui fixed bottom-5 right-5 z-[60] hidden items-center gap-3 sm:flex">
        <span className="flex items-center gap-2 text-[13px] text-muted">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            aria-hidden
          >
            <path d="M8 1v14M1 8h14M8 1 6 3M8 1l2 2M8 15l-2-2M8 15l2-2M1 8l2-2M1 8l2 2M15 8l-2-2M15 8l-2 2" />
          </svg>
          Drag to explore
        </span>
        {(
          [
            ["Zoom out", "M3 8h10", -0.2, zoom <= MIN_ZOOM],
            ["Zoom in", "M3 8h10M8 3v10", 0.2, zoom >= MAX_ZOOM],
          ] as const
        ).map(([label, glyph, next, disabled]) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            disabled={disabled}
            onClick={() => glideZoom(zoomRef.current + next)}
            className="focus-ring grid h-11 w-11 place-items-center rounded-full border border-ink/25 bg-paper/90 backdrop-blur transition hover:border-ink disabled:opacity-35"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden>
              <path d={glyph} />
            </svg>
          </button>
        ))}
      </div>
    </>
  );
}
