"use client";

import Link from "next/link";
import { useState } from "react";
import { MATERIAL_TONE, collectionBySlug, type Product } from "@/lib/data";
import type { Spec } from "@/lib/specs";
import { artScale, ProductArt } from "./ProductArt";

export function ProductHero({
  product,
  specs,
}: {
  product: Product;
  specs: Spec[];
}) {
  const [finish, setFinish] = useState(0);
  const [view, setView] = useState(0);
  // Photo first when there is one; the cut-out piece is the second view.
  const modes: ("room" | "cut")[] = product.room ? ["room", "cut"] : ["cut"];
  const mode = modes[view] ?? "cut";
  const views = modes.length;
  const collection = collectionBySlug(product.collection);

  // Reorder materials so the chosen finish becomes the hero material.
  const shown: Product = {
    ...product,
    materials: [
      product.materials[finish],
      ...product.materials.filter((_, i) => i !== finish),
    ],
  };

  return (
    <section className="grid gap-10 px-5 pb-16 pt-24 md:px-[1.25rem] md:pt-[8rem] lg:grid-cols-[1.25fr_1fr] lg:gap-[1.25rem]">
      <div className="lg:sticky lg:top-[8rem] lg:self-start">
        <div className="group relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden spot rounded-[9px] border border-line transition-colors duration-500 hover:border-ink focus-within:border-ink lg:aspect-auto lg:h-[calc(100svh-12rem)]">
          {mode === "cut" || !product.room ? (
            <div key="cut" className="view-in" style={{ width: `${Math.min(artScale(product), 1) * 82}%` }}>
              <div className="transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                <ProductArt product={shown} bare />
              </div>
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key="room"
              src={product.room}
              alt={`${product.name} in a styled room`}
              draggable={false}
              className="view-in absolute inset-0 h-full w-full select-none object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          )}

          {product.isNew && (
            <span className="absolute left-4 top-4 text-[12px] text-bronze">(New)</span>
          )}
        </div>
        <div className="mt-3 flex items-center justify-between gap-4">
          <p className="label text-muted" aria-live="polite">
            (View {view + 1} / {views}){" "}
            {mode === "room" ? "In situ" : `${product.materials[finish]} finish`}
          </p>
          {views > 1 && (
            <div role="group" aria-label="Image view" className="flex gap-2">
              {modes.map((m, i) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setView(i)}
                  aria-pressed={view === i}
                  className={`focus-ring rounded-full border px-4 py-1.5 text-[12px] transition-colors duration-500 ${
                    view === i
                      ? "border-ink bg-ink text-paper"
                      : "border-line hover:border-ink"
                  }`}
                >
                  {m === "room" ? "In situ" : "Piece"}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="lg:px-[3rem] lg:pt-4">
        <nav aria-label="Breadcrumb" className="label text-muted">
          <Link href="/collections" className="focus-ring hover:text-ink">
            Collection
          </Link>{" "}
          /{" "}
          <Link
            href={`/collections?collection=${product.collection}`}
            className="focus-ring hover:text-ink"
          >
            {collection?.name}
          </Link>
        </nav>

        <h1 className="display mt-6 text-[clamp(48px,7vw,8rem)]">
          {product.name}
        </h1>
        <p className="mt-6 max-w-md text-[17px] text-muted">
          {product.summary}
        </p>

        <div className="mt-10" role="group" aria-label="Finish">
          <p className="label mb-3 text-muted">
            (Finish){" "}
            <span className="text-ink">{product.materials[finish]}</span>
          </p>
          <div className="flex flex-wrap gap-3">
            {product.materials.map((m, i) => (
              <button
                key={m}
                type="button"
                onClick={() => setFinish(i)}
                aria-pressed={finish === i}
                aria-label={m}
                className={`focus-ring flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-4 text-[13px] transition ${
                  finish === i ? "border-ink" : "border-line hover:border-ink"
                }`}
              >
                <span
                  className="h-6 w-6 rounded-full border border-line"
                  style={{ background: MATERIAL_TONE[m] }}
                />
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <span className="label text-muted">Price on request</span>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href={`/contact?piece=${encodeURIComponent(product.name)}&intent=enquiry`}
              className="focus-ring magnetic inline-flex min-h-11 items-center gap-3 rounded-full bg-ink px-7 text-[15px] text-paper transition hover:opacity-85"
            >
              Enquire <span aria-hidden className="pill-arrow">→</span>
            </Link>
            <Link
              href={`/contact?piece=${encodeURIComponent(product.name)}&intent=viewing`}
              className="focus-ring inline-flex min-h-11 items-center rounded-full border border-line px-6 text-[15px] transition-colors duration-500 hover:border-ink"
            >
              Book a viewing
            </Link>
            <Link
              href={`/contact?piece=${encodeURIComponent(product.name)}&intent=swatches`}
              className="focus-ring inline-flex min-h-11 items-center rounded-full border border-line px-6 text-[15px] transition-colors duration-500 hover:border-ink"
            >
              Request swatches
            </Link>
          </div>
          <p className="mt-4 text-[13px] text-muted">
            Made to order in 10 to 14 weeks. We reply within two working days.
          </p>
        </div>

        <dl className="mt-14 border-t border-line">
          {specs.map((s) => (
            <div
              key={s.label}
              className="sd-rise grid grid-cols-[140px_1fr] gap-4 border-b border-line py-4 text-[14px]"
            >
              <dt className="label text-muted">({s.label})</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
