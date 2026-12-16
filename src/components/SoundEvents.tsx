"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { getMusicOn, playSound, startMusic, stopMusic } from "@/lib/sound";

// Delegated listeners so every page gets sound without touching each component.
//  - open a piece: walnut knock       - lights toggle: small switch
//  - any other button or link: soft tick
//  - pointing at a piece: barely-there tick (mouse only)
//  - changing page: a sweep of air
// Controls that make their own sound are marked data-sound="own".
export function SoundEvents() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    playSound("page");
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("a, button");
      if (!el || el.closest("[data-sound='own']")) return;
      if (el.matches("a[href^='/products/']")) playSound("knock");
      else if (el.matches("button[aria-label*='lights']")) playSound("switch");
      else playSound("tap");
    };

    let lastHover: Element | null = null;
    let lastAt = 0;
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const tile = (e.target as Element | null)?.closest?.(".tile, article.group");
      if (!tile || tile === lastHover) return;
      lastHover = tile;
      const now = performance.now();
      if (now - lastAt < 120) return;
      lastAt = now;
      playSound("hover");
    };
    const onOut = (e: PointerEvent) => {
      if (!(e.relatedTarget as Element | null)?.closest?.(".tile, article.group")) lastHover = null;
    };

    // Saved "music on" can only start after the first click or key press.
    const resume = () => {
      if (getMusicOn()) startMusic();
    };
    // Pause the music while the tab is hidden.
    const onVis = () => {
      if (document.hidden) stopMusic();
      else resume();
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    document.addEventListener("pointerdown", resume);
    document.addEventListener("keydown", resume);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("pointerdown", resume);
      document.removeEventListener("keydown", resume);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return null;
}
