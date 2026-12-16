"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => mo.disconnect();
}
const read = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

// "Lights on / lights off": warm evening theme. The circle grows out of the
// button like a lamp being switched, via the View Transitions API.
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, read, () => "light" as Theme);
  const on = theme === "light";

  function flip(e: React.MouseEvent<HTMLButtonElement>) {
    const next: Theme = on ? "dark" : "light";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {}
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !document.startViewTransition) return apply();

    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    );
    const t = document.startViewTransition(apply);
    t.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 800,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
  }

  return (
    <button
      type="button"
      onClick={flip}
      aria-label={on ? "Turn the lights off" : "Turn the lights on"}
      className={`focus-ring flex h-9 items-center gap-2 rounded-[4px] bg-ink px-3 text-[12px] font-normal text-paper md:h-[3.333rem] md:gap-[0.5rem] md:rounded-[0.25rem] md:px-[1rem] md:text-[1rem] ${className}`}
    >
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden className="md:h-[1.1rem] md:w-[1.1rem]">
        <path
          d="M5.2 11.2c0-.9-1.7-1.8-1.7-3.9a4.5 4.5 0 0 1 9 0c0 2.1-1.7 3-1.7 3.9M6 13.2h4M6.6 15h2.8"
          fill={on ? "currentColor" : "none"}
          style={{ transition: "fill 0.6s ease" }}
        />
      </svg>
      {on ? "lights on" : "lights off"}
    </button>
  );
}
