"use client";

import { useEffect } from "react";

// Pills marked `.magnetic` drift a few pixels toward the pointer and settle
// back on leave. Uses the individual `translate` property so hover transforms
// are untouched. Off for touch and for reduced motion.
export function Magnetic() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let el: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      const t = (e.target as Element | null)?.closest<HTMLElement>(".magnetic") ?? null;
      if (el && el !== t) el.style.translate = "";
      el = t;
      if (!t) return;
      const r = t.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / r.width;
      const y = (e.clientY - (r.top + r.height / 2)) / r.height;
      t.style.translate = `${x * 10}px ${y * 8}px`;
    };
    const leave = () => { if (el) el.style.translate = ""; el = null; };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);
  return null;
}
