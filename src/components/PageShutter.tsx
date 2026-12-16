"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { NAV } from "@/lib/nav";

const COLS = 6;
const STAGGER = 80; // ms between pillars
const DUR = 700; // ms per pillar

type Phase = "idle" | "down" | "up";

// Page change as a shutter: six pillars drop to cover the page, the route
// changes behind them, then they lift away to reveal the new page.
export function PageShutter() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const target = useRef<string | null>(null);
  const [label, setLabel] = useState("");
  const total = DUR + STAGGER * (COLS - 1);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      e.preventDefault(); // Next's Link sees defaultPrevented and stands down
      if (target.current) return;
      const hit = NAV.find((n) => n.href === url.pathname);
      setLabel(hit ? hit.label : url.pathname.startsWith("/products") ? "Piece" : "");
      target.current = url.pathname + url.search + url.hash;
      setPhase("down");
      window.setTimeout(() => {
        // Covered: jump to the top at once (the site scrolls smoothly, which
        // would otherwise sweep past the footer in view of the visitor).
        window.scrollTo({ top: 0, behavior: "instant" });
        router.push(target.current!);
      }, total);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router, total]);

  // New route is in: lift the pillars.
  useEffect(() => {
    if (!target.current) return;
    target.current = null;
    window.scrollTo({ top: 0, behavior: "instant" });
    const t1 = window.setTimeout(() => setPhase("up"), 120);
    const t2 = window.setTimeout(() => setPhase("idle"), 120 + total + 50);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [pathname, total]);

  if (phase === "idle") return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <div className="flex h-full">
        {Array.from({ length: COLS }, (_, i) => (
          <div
            key={`${phase}-${i}`}
            className="h-full flex-1 border-r border-line bg-paper last:border-r-0"
            style={{
              animation: `${phase === "down" ? "shutter-down" : "shutter-up"} ${DUR}ms cubic-bezier(0.22, 1, 0.36, 1) ${i * STAGGER}ms both`,
            }}
          />
        ))}
      </div>
      {label && (
        <p
          key={phase}
          className="label absolute bottom-6 left-5 text-muted md:bottom-[1.25rem] md:left-[1.25rem]"
          style={{ animation: `${phase === "down" ? "shutter-label-in" : "shutter-label-out"} 500ms ease ${phase === "down" ? DUR : 0}ms both` }}
        >
          ({label})
        </p>
      )}
    </div>
  );
}
