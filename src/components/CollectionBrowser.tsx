"use client";

import { ThemeToggle } from "./ThemeToggle";
import { SoundToggle } from "./SoundToggle";
import { playSound } from "@/lib/sound";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BRAND,
  COLLECTIONS,
  MATERIALS,
  PRODUCT_TYPES,
  PRODUCTS,
  ROOMS,
  type Material,
  type ProductType,
  type Room,
} from "@/lib/data";
import { NAV } from "@/lib/nav";
import { ExploreField } from "./ExploreField";
import { CollectionCard } from "./CollectionCard";

export type View = "explore" | "grid";

export type Filters = {
  type?: ProductType;
  material?: Material;
  room?: Room;
  collection?: string;
  custom?: boolean;
};

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`focus-ring rounded-full border px-3.5 py-1.5 text-[13px] transition ${
        active
          ? "border-ink bg-ink text-paper"
          : "border-ink/55 hover:border-ink"
      }`}
    >
      {children}
    </button>
  );
}

function Group<T extends string>({
  label,
  options,
  value,
  onChange,
  format = (o: T) => o as string,
}: {
  label: string;
  options: T[];
  value?: T;
  onChange: (v?: T) => void;
  format?: (o: T) => string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap items-center gap-2"
    >
      <span aria-hidden className="label mr-2 w-20 shrink-0 text-muted">
        ({label})
      </span>
      {options.map((o) => (
        <Chip
          key={o}
          active={value === o}
          onClick={() => onChange(value === o ? undefined : o)}
        >
          {format(o)}
        </Chip>
      ))}
    </div>
  );
}

// Segmented pill like Palmer's: a square icon cell and a label cell 2px apart.
// The label cell is collapsed at rest and slides open on hover/focus (0.5s).
// Palmer: on hover the label rolls down letter by letter (a copy slides in
// from above), 0.5s with a small stagger.
function RollText({ text, alt }: { text: string; alt: string }) {
  // Two stacked labels: `text` rests in view, `alt` waits just above and rolls
  // down into place on hover, letter by letter (Palmer's view button).
  const row = (str: string, cls: string) => (
    <span className={`absolute inset-x-0 flex justify-center ${cls}`}>
      {str.split("").map((ch, i) => (
        <span
          key={i}
          className="inline-block whitespace-pre transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/pill:translate-y-full group-focus-visible/pill:translate-y-full"
          style={{ transitionDelay: `${i * 18}ms` }}
        >
          {ch}
        </span>
      ))}
    </span>
  );
  return (
    <span
      aria-hidden
      className="relative block h-[1.4em] overflow-hidden leading-[1.4]"
    >
      {row(text, "top-0")}
      {row(alt, "bottom-full")}
    </span>
  );
}

// Palmer's 3x3 dot icon: on hover it morphs into the scattered "experience"
// arrangement (middle sides fade, top dots drop, bottom dots rise).
function ViewDots({ rest }: { rest: "grid" | "scatter" }) {
  return (
    <span className="vdots" data-rest={rest} aria-hidden>
      {Array.from({ length: 9 }, (_, i) => (
        <i key={i} />
      ))}
    </span>
  );
}

function Pill({
  icon,
  label,
  onClick,
  dark = false,
  open = false,
  expanded,
  controls,
  badge,
  large = false,
  iconOnly = false,
  roll = false,
  sizer,
  alt,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  dark?: boolean;
  open?: boolean;
  expanded?: boolean;
  controls?: string;
  badge?: number;
  large?: boolean;
  iconOnly?: boolean;
  roll?: boolean;
  /** Longest label, reserved invisibly so the pill never changes width. */
  sizer?: string;
  /** Label that rolls in on hover (with `roll`). */
  alt?: string;
}) {
  const sz = large ? "md:h-[3.333rem]" : "md:h-[3rem]";
  const szw = large ? "md:w-[3.333rem]" : "md:w-[3rem]";
  const cell = dark
    ? "border-ink bg-ink text-paper"
    : "border-line bg-paper text-ink group-hover/pill:border-ink";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      aria-controls={controls}
      aria-label={label}
      className={`focus-ring group/pill relative flex h-9 items-stretch text-[12px] font-medium md:text-[1rem] ${sz}`}
    >
      <span
        className={`grid h-9 w-9 place-items-center rounded-[4px] border transition-colors duration-500 md:rounded-[0.25rem] ${sz} ${szw} ${cell}`}
      >
        {icon}
      </span>
      {!iconOnly && (
        <span
          className={`hidden transition-[grid-template-columns] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:grid ${
            open
              ? "grid-cols-[1fr]"
              : "grid-cols-[0fr] group-hover/pill:grid-cols-[1fr] group-focus-visible/pill:grid-cols-[1fr]"
          }`}
        >
          <span className="overflow-hidden">
            <span
              className={`-ml-px flex h-9 items-center gap-2 whitespace-nowrap rounded-[4px] border px-3 transition-colors duration-500 md:rounded-[0.25rem] md:px-[1.6rem] ${sz} ${cell}`}
            >
              {sizer ? (
                <span className="grid">
                  <span className="col-start-1 row-start-1">
                    {roll ? (
                      <RollText text={label} alt={alt ?? label} />
                    ) : (
                      label
                    )}
                  </span>
                  <span
                    aria-hidden
                    className="invisible col-start-1 row-start-1 h-0 overflow-hidden"
                  >
                    {sizer}
                  </span>
                </span>
              ) : roll ? (
                <RollText text={label} alt={alt ?? label} />
              ) : (
                label
              )}
            </span>
          </span>
        </span>
      )}
      {!!badge && (
        <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-ink px-1 text-[10px] leading-none text-paper">
          {badge}
        </span>
      )}
    </button>
  );
}

// Palmer's filter glyph: three rules with a knob each; on hover the knobs
// slide to the opposite positions.
function FilterSliders() {
  return (
    <span className="fslider" aria-hidden>
      <i />
      <i />
      <i />
    </span>
  );
}

const icons = {
  close: (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      aria-hidden
    >
      <path d="m3 3 10 10M13 3 3 13" />
    </svg>
  ),
  menu: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden
    >
      <path d="M3 5h12M3 9h12M3 13h12" />
    </svg>
  ),
  filter: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden
    >
      <path d="M2 5h14M2 9h14M2 13h14" />
      <circle cx="6" cy="5" r="1.8" fill="var(--paper)" />
      <circle cx="12" cy="9" r="1.8" fill="var(--paper)" />
      <circle cx="7" cy="13" r="1.8" fill="var(--paper)" />
    </svg>
  ),
  grid: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="currentColor"
      aria-hidden
    >
      {[3, 9, 15].flatMap((x) =>
        [3, 9, 15].map((y) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="1.4" />
        )),
      )}
    </svg>
  ),
  scatter: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="currentColor"
      aria-hidden
    >
      {[
        [9, 2.5],
        [4, 6],
        [14, 6.5],
        [7, 10.5],
        [13, 12.5],
        [3.5, 14.5],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="1.5" />
      ))}
    </svg>
  ),
};

export function CollectionBrowser({
  initial,
  initialView,
}: {
  initial: Filters;
  initialView: View;
}) {
  const [f, setF] = useState<Filters>(initial);
  const [view, setView] = useState<View>(initialView);
  const hero = useRef<HTMLElement>(null);

  // Fade the intro copy out as it scrolls up under the logo (Palmer).
  useEffect(() => {
    if (view !== "grid") return;
    const onScroll = () => {
      const el = hero.current;
      if (!el) return;
      const o = Math.max(0, Math.min(1, 1 - (window.scrollY - 120) / 340));
      el.style.opacity = String(o);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [view]);
  const [filterOpen, setFilterOpen] = useState(false);
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const leaving = useRef(false);

  const update = useCallback((patch: Partial<Filters>) => {
    setF((prev) => ({ ...prev, ...patch }));
  }, []);

  // Keep the URL in sync so any view or filter can be shared.
  useEffect(() => {
    const q = new URLSearchParams();
    if (view === "grid") q.set("view", "grid");
    if (f.type) q.set("type", f.type);
    if (f.material) q.set("material", f.material);
    if (f.room) q.set("room", f.room);
    if (f.collection) q.set("collection", f.collection);
    if (f.custom) q.set("custom", "1");
    const qs = q.toString();
    const target = qs ? `/collections?${qs}` : "/collections";
    if (window.location.pathname + window.location.search !== target) {
      window.history.replaceState(null, "", target);
    }
  }, [f, view]);

  // The explore view owns the whole screen, so the page itself must not scroll.
  useEffect(() => {
    if (view !== "explore") return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, [view]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      setFilterOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Focus management for the non-modal filter dialog: move focus in on open,
  // hand it back to the trigger on close (only if it was inside the panel).
  const filterWasOpen = useRef(false);
  useEffect(() => {
    const panel = document.getElementById("filter-panel");
    if (!panel) return;
    if (filterOpen) {
      filterWasOpen.current = true;
      const t = window.setTimeout(
        () =>
          panel
            .querySelector<HTMLElement>("button")
            ?.focus({ preventScroll: true }),
        80,
      );
      return () => window.clearTimeout(t);
    }
    if (filterWasOpen.current) {
      filterWasOpen.current = false;
      if (
        panel.contains(document.activeElement) ||
        document.activeElement === document.body
      ) {
        document
          .querySelector<HTMLElement>('[aria-controls="filter-panel"]')
          ?.focus({ preventScroll: true });
      }
    }
  }, [filterOpen]);

  const results = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          (!f.type || p.type === f.type) &&
          (!f.material || p.materials.includes(f.material)) &&
          (!f.room || p.rooms.includes(f.room)) &&
          (!f.collection || p.collection === f.collection) &&
          (!f.custom || p.customizable),
      ),
    [f],
  );
  const groups = useMemo(
    () =>
      COLLECTIONS.map((collection) => ({
        collection,
        products: results.filter((p) => p.collection === collection.slug),
      })).filter((g) => g.products.length > 0),
    [results],
  );
  const visible = useMemo(() => new Set(results.map((p) => p.slug)), [results]);

  const activeCount = [
    f.type,
    f.material,
    f.room,
    f.collection,
    f.custom,
  ].filter(Boolean).length;
  const reset = () =>
    update({
      type: undefined,
      material: undefined,
      room: undefined,
      collection: undefined,
      custom: false,
    });

  const empty = results.length === 0;

  return (
    <>
      {view === "explore" ? (
        <>
          <h1 className="sr-only">The Collection</h1>
          <ExploreField visible={visible} />
        </>
      ) : (
        <>
          <section
            ref={hero}
            className="px-5 pb-12 pt-28 md:px-[1.25rem] md:pb-[2.84rem] md:pt-[13.47rem]"
          >
            <h1 className="display -ml-[0.5rem] max-w-[14ch] text-[clamp(52px,17vw,88px)] leading-[0.9] tracking-[-0.04em] md:ml-[-0.7rem] md:max-w-none md:text-[clamp(44px,6.6vw,8rem)] !tracking-[-0.04em]">
              <span
                className="reveal-line"
                style={{ "--d": "0ms" } as React.CSSProperties}
              >
                <span>Explore {BRAND.name}</span>
              </span>
              <span
                className="reveal-line"
                style={{ "--d": "120ms" } as React.CSSProperties}
              >
                <span>furniture collections</span>
              </span>
            </h1>
            <p className="mt-8 max-w-[25rem] text-[16px] font-normal leading-[1.4] tracking-[-0.02em] md:mt-[2.5rem] md:max-w-[62rem] md:text-[1.125rem] md:leading-[1.575rem]">
              <span
                className="reveal-line"
                style={{ "--d": "320ms" } as React.CSSProperties}
              >
                <span>
                  Furniture and objects in walnut, travertine and linen, made to
                  order and personalised for your home. Every piece is shaped by
                  hand and finished to your choice of timber, stone and fabric.
                </span>
              </span>
            </p>
          </section>

          <section aria-label="Products" className="px-5 pb-32 md:px-[1.25rem]">
            {!empty && (
              <ul className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 md:gap-x-[1rem] md:gap-y-[3rem] lg:grid-cols-3">
                {groups.map(({ collection, products }, gi) => (
                  <li
                    key={collection.slug}
                    className="reveal-card md:pb-[0.54rem]"
                    style={
                      { "--d": `${600 + gi * 130}ms` } as React.CSSProperties
                    }
                  >
                    <CollectionCard
                      collection={collection}
                      products={products}
                      onExplore={(slug) => {
                        update({ collection: slug });
                        setView("explore");
                        window.scrollTo(0, 0);
                      }}
                    />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}

      {empty && (
        <div
          className={`z-[56] px-5 text-center ${
            view === "explore"
              ? "pointer-events-none fixed inset-0 grid place-content-center"
              : "-mt-16 pb-28"
          }`}
        >
          <p className="display text-[clamp(32px,4vw,56px)]">
            Nothing matches yet.
          </p>
          <p className="mx-auto mt-4 max-w-md text-muted">
            Try resetting the filters to see every piece.
          </p>
          <div className="pointer-events-auto mt-8 flex justify-center gap-6 text-[14px]">
            <button
              type="button"
              onClick={reset}
              className="focus-ring underline underline-offset-4"
            >
              Reset filters
            </button>
          </div>
        </div>
      )}

      {/* Filter popover */}
      {
        <>
          <button
            type="button"
            aria-label="Close filters"
            tabIndex={-1}
            onClick={() => setFilterOpen(false)}
            className={`fixed inset-0 z-[55] cursor-default ${filterOpen ? "" : "pointer-events-none"}`}
          />
          <div
            id="filter-panel"
            role="dialog"
            aria-label="Filter products"
            data-open={filterOpen}
            inert={!filterOpen}
            className="glass-panel fixed bottom-[4.5rem] left-1/2 z-[60] max-h-[calc(100svh-9rem)] w-[min(92vw,640px)] space-y-4 overflow-y-auto rounded-2xl p-5 md:bottom-[5.5rem]"
          >
            <Group
              label="Type"
              options={PRODUCT_TYPES}
              value={f.type}
              onChange={(v) => update({ type: v })}
            />
            <Group
              label="Material"
              options={MATERIALS}
              value={f.material}
              onChange={(v) => update({ material: v })}
            />
            <Group
              label="Room"
              options={ROOMS}
              value={f.room}
              onChange={(v) => update({ room: v })}
            />
            <Group
              label="Series"
              options={COLLECTIONS.map((c) => c.slug)}
              value={f.collection}
              onChange={(v) => update({ collection: v })}
              format={(slug) =>
                COLLECTIONS.find((c) => c.slug === slug)?.name ?? slug
              }
            />
            <div
              role="group"
              aria-label="Option"
              className="flex flex-wrap items-center gap-4"
            >
              <span aria-hidden className="label mr-2 w-20 shrink-0 text-muted">
                (Option)
              </span>
              <Chip
                active={!!f.custom}
                onClick={() => update({ custom: !f.custom })}
              >
                Customizable only
              </Chip>
              <button
                type="button"
                onClick={reset}
                disabled={activeCount === 0}
                className="focus-ring ml-auto text-[13px] underline underline-offset-4 disabled:opacity-35"
              >
                Reset
              </button>
            </div>
          </div>
        </>
      }

      {/* Palmer layout: logo top-left, view switch top-centre, menu + filter bottom-centre */}
      <header
        className={`fixed inset-x-0 top-0 z-[60] h-[76px] md:h-[8rem] pointer-events-none ${
          view === "grid" ? "" : ""
        }`}
      >
        <Link
          href="/"
          style={{ viewTransitionName: "site-logo" }}
          className="focus-ring intro-logo pointer-events-auto absolute left-5 top-5 text-[26px] font-normal leading-none tracking-[-0.04em] md:left-[1.25rem] md:top-[2.3rem] md:text-[2.6rem] md:leading-none"
        >
          {BRAND.name}
        </Link>
        <div className="intro-ui pointer-events-auto absolute left-1/2 top-[15px] -translate-x-1/2 md:top-[1.93rem]">
          <Pill
            large
            icon={<ViewDots rest={view === "explore" ? "scatter" : "grid"} />}
            label={view === "explore" ? "experience view" : "grid view"}
            alt={view === "explore" ? "grid view" : "experience view"}
            roll
            sizer="experience view"
            open
            onClick={() => {
              setFilterOpen(false);
              const swap = () => {
                setView(view === "explore" ? "grid" : "explore");
                window.scrollTo(0, 0);
              };
              // Palmer: products shrink to nothing first, then the view changes.
              const tiles =
                view === "explore"
                  ? document.querySelectorAll<HTMLElement>("[data-pop].on")
                  : [];
              if (
                !tiles.length ||
                matchMedia("(prefers-reduced-motion: reduce)").matches
              )
                return swap();
              if (leaving.current) return;
              leaving.current = true;
              tiles.forEach((t) => {
                t.style.setProperty("--sd", `${Math.random() * 300}ms`);
                t.classList.add("out");
              });
              window.setTimeout(() => {
                leaving.current = false;
                swap();
              }, 900);
            }}
          />
        </div>
      </header>
      {menuOpen && (
        <div
          className="fixed inset-0 z-[55]"
          onClick={() => setMenuOpen(false)}
          aria-hidden
        />
      )}
      <div style={{ viewTransitionName: "site-menu" }} className="intro-ui fixed right-5 top-[15px] z-[60] md:right-[1.25rem] md:top-[1.93rem]">
        <nav
          aria-label="Primary"
          className="flex flex-row-reverse items-start gap-[3px] md:gap-[0.25rem]"
        >
          <button
            type="button"
            data-sound="own"
            onClick={() => {
              playSound(menuOpen ? "close" : "open");
              setMenuOpen((v) => !v);
            }}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={`focus-ring grid h-11 w-11 shrink-0 place-items-center border border-ink bg-ink text-paper transition-[border-radius] duration-500 md:h-[3.333rem] md:w-[3.333rem] ${
              menuOpen ? "rounded-full" : "rounded-[4px] md:rounded-[0.25rem]"
            }`}
          >
            {menuOpen ? icons.close : icons.menu}
          </button>
          {menuOpen && (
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
                      onClick={() => setMenuOpen(false)}
                      className="focus-ring group/l flex h-11 items-center rounded-[4px] bg-ink px-3 text-[12px] font-normal text-paper md:h-[3.333rem] md:rounded-[0.25rem] md:px-[1rem] md:text-[1rem]"
                    >
                      <span
                        className={`h-[0.375rem] rounded-full bg-paper transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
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
            </ul>
          )}
        </nav>
      </div>
      <div
        className={`intro-ui fixed bottom-5 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 transition duration-500 md:bottom-[1.3rem] md:gap-[0.9rem] ${
          menuOpen ? "pointer-events-none translate-y-3 opacity-0" : ""
        }`}
      >
        <Pill
          icon={<FilterSliders />}
          open
          roll
          label={`filter · ${results.length}`}
          sizer={`filter · ${results.length}`}
          badge={activeCount}
          expanded={filterOpen}
          controls="filter-panel"
          onClick={() => setFilterOpen((v) => !v)}
        />
      </div>
      <p className="sr-only" aria-live="polite">
        {results.length} {results.length === 1 ? "piece" : "pieces"} shown
      </p>
    </>
  );
}
