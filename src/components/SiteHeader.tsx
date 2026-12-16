"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BRAND } from "@/lib/data";
import { NAV } from "@/lib/nav";
import { ThemeToggle } from "./ThemeToggle";
import { SoundToggle } from "./SoundToggle";
import { MusicToggle } from "./MusicToggle";
import { playSound } from "@/lib/sound";

// Same top bar as the collections page: big logo top-left, black square menu
// button top-right that unfolds into black pills.
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [overFooter, setOverFooter] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Once the page moves, give the logo a soft backing so it stays legible over photos.
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 80);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Fade the fixed logo and menu away once the footer reaches the top of the
  // viewport, so they never float over its artwork.
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const io = new IntersectionObserver(
      ([e]) => setOverFooter(e.isIntersecting),
      { rootMargin: `0px 0px -${Math.max(window.innerHeight - 200, 0)}px 0px` },
    );
    io.observe(footer);
    return () => io.disconnect();
  }, [pathname]);
  const hide = overFooter && !open;
  const fade = `transition-opacity duration-300 ${hide ? "pointer-events-none opacity-0" : ""}`;
  // The collections page brings its own top bar (logo, view controls, menu).
  if (pathname === "/collections") return null;

  return (
    <>
      <Link
        href="/"
        style={{ viewTransitionName: "site-logo" }}
        className={`focus-ring ${fade} ${scrolled ? "bg-paper/75 backdrop-blur-md" : ""} -ml-2 rounded-[6px] px-2 py-1 fixed left-5 top-5 z-[60] text-[26px] font-normal leading-none tracking-[-0.04em] md:left-[1.25rem] md:top-[2.3rem] md:text-[2.6rem]`}
        aria-hidden={hide || undefined}
        tabIndex={hide ? -1 : undefined}
      >
        {BRAND.name}
      </Link>

      {open && (
        <div
          className="fixed inset-0 z-[55]"
          onClick={() => setOpen(false)}
          aria-hidden
        />
      )}
      <div style={{ viewTransitionName: "site-menu" }} className={`${fade} fixed right-5 top-[15px] z-[60] md:right-[1.25rem] md:top-[1.93rem]`} inert={hide}>
        <nav
          aria-label="Primary"
          className="flex flex-row-reverse items-start gap-[3px] md:gap-[0.25rem]"
        >
          <button
            type="button"
            data-sound="own"
            onClick={() => {
              playSound(open ? "close" : "open");
              setOpen((v) => !v);
            }}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className={`focus-ring grid h-9 w-9 shrink-0 place-items-center border border-ink bg-ink text-paper transition-[border-radius] duration-500 md:h-[3.333rem] md:w-[3.333rem] ${
              open ? "rounded-full" : "rounded-[4px] md:rounded-[0.25rem]"
            }`}
          >
            {open ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
                <path d="m3 3 10 10M13 3 3 13" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                <path d="M3 5h12M3 9h12M3 13h12" />
              </svg>
            )}
          </button>
          {open && (
            <ul className="flex flex-col items-end gap-[3px] md:flex-row-reverse md:gap-[0.25rem]">
              {[...NAV].reverse().map((item, i, all) => {
                const active = pathname === item.href;
                const order = all.length - 1 - i;
                return (
                  <li
                    key={item.href}
                    style={{
                      animation: `menu-rise 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${order * 55}ms backwards`,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="focus-ring group/l flex h-9 items-center rounded-[4px] bg-ink px-3 text-[12px] font-normal text-paper md:h-[3.333rem] md:rounded-[0.25rem] md:px-[1rem] md:text-[1rem]"
                    >
                      <span
                        className={`h-[0.375rem] rounded-full bg-paper transition-all duration-500 ease-out ${
                          active
                            ? "mr-[0.4rem] w-[0.375rem]"
                            : "mr-0 w-0 group-hover/l:mr-[0.4rem] group-hover/l:w-[0.375rem] group-focus-visible/l:mr-[0.4rem] group-focus-visible/l:w-[0.375rem]"
                        }`}
                      />
                      {item.label.toLowerCase()}
                    </Link>
                  </li>
                );
              })}
              <li style={{ animation: "menu-rise 0.6s cubic-bezier(0.22, 1, 0.36, 1) 220ms backwards" }}>
                <ThemeToggle />
              </li>
              <li style={{ animation: "menu-rise 0.6s cubic-bezier(0.22, 1, 0.36, 1) 275ms backwards" }}>
                <SoundToggle />
              </li>
              <li style={{ animation: "menu-rise 0.6s cubic-bezier(0.22, 1, 0.36, 1) 330ms backwards" }}>
                <MusicToggle />
              </li>
            </ul>
          )}
        </nav>
      </div>
    </>
  );
}
