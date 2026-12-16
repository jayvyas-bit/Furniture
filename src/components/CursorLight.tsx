"use client";

import { useEffect } from "react";

// Feeds the cursor position into `.spot` cards so the evening theme can
// draw a faint pool of lamplight under the pointer (pure CSS does the rest).
export function CursorLight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const move = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest<HTMLElement>(".spot") ?? null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", move, { passive: true });
    return () => {
      document.removeEventListener("pointermove", move);
    };
  }, []);
  return null;
}
