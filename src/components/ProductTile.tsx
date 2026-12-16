import Link from "next/link";
import type { Product } from "@/lib/data";
import { artScale, ProductArt } from "./ProductArt";

// Square outlined card with the object centred, as on Palmer's grid view.
// Hover: border darkens, object lifts slightly, dark "explore" button slides in.
export function ProductTile({ product }: { product: Product }) {
  return (
    <article className="group">
      <Link
        href={`/products/${product.slug}`}
        className="focus-ring block rounded-[9px]"
        aria-label={`${product.name}, ${product.type}`}
      >
        <div className="relative flex aspect-square items-center justify-center overflow-hidden spot rounded-[9px] border border-line transition-colors duration-500 group-hover:border-ink">
          {product.room && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.room}
              alt=""
              aria-hidden
              loading="lazy"
              draggable={false}
              className="tile-room absolute inset-0 h-full w-full object-cover"
            />
          )}
          <div
            className={`relative transition-transform duration-500 ease-out group-hover:scale-[1.04]${product.room ? " tile-art" : ""}`}
            style={{ width: `${artScale(product) * 78}%` }}
          >
            <ProductArt product={product} bare />
          </div>

          {product.isNew && (
            <span className="absolute left-4 top-4 text-[12px] text-bronze">(New)</span>
          )}
          <span className="absolute bottom-3 right-3 flex h-9 translate-y-2 items-center gap-2 rounded-[3px] bg-ink px-3 text-[12px] font-medium text-paper opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            explore
            <svg
              width="11"
              height="11"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              aria-hidden
            >
              <path d="M2 10 10 2M4 2h6v6" />
            </svg>
          </span>
        </div>

        <div className="mt-2.5 flex items-baseline justify-between gap-4 text-[18px] leading-[1.4]">
          <h2 className="font-light tracking-[-0.03em]">{product.name}</h2>
          <span className="font-light capitalize">{product.type}</span>
        </div>
      </Link>
    </article>
  );
}
