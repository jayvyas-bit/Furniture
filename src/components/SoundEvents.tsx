"use client";

import { useEffect } from "react";
import { playSound } from "@/lib/sound";

// One delegated listener: opening a piece makes a quiet walnut knock.
export function SoundEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href^='/products/']");
      if (a) playSound("knock");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
