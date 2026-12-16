/* eslint-disable @next/next/no-img-element */
import { MATERIAL_TONE, type Product, type ProductType } from "@/lib/data";

// Placeholder imagery: simple tonal furniture illustrations.
// Swap for real photography by replacing this component's usage in ProductTile.

function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) =>
    Math.max(0, Math.min(255, Math.round(c + amt * 255)));
  const r = f((n >> 16) & 255);
  const g = f((n >> 8) & 255);
  const b = f(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

// Relative on-screen size per type, so a vase doesn't render as big as a sofa.
export const ART_SCALE: Record<ProductType, number> = {
  Sofas: 1,
  Beds: 1,
  Chairs: 0.72,
  Tables: 0.9,
  Storage: 0.88,
  Lighting: 0.6,
  Decor: 0.42,
};

// Per-product size wins over the per-type default.
export function artScale(p: Product) {
  return p.scale ?? ART_SCALE[p.type];
}

// Width / height of the tight "bare" crop below.
export const BARE_RATIO = 320 / 270;

export function ProductArt({
  product,
  bg = "#E4DED2",
  bare = false,
}: {
  product: Product;
  bg?: string;
  /** Transparent cut-out with a soft drop shadow, like a photo on white. */
  bare?: boolean;
}) {
  if (product.image) {
    const alt = `${product.name}, ${product.type}`;
    if (bare) {
      // Baked floor shadow (scripts/make-shadows.py): a tight contact shadow
      // under every foot plus a soft pool, each at that foot's own height.
      return (
        <div className="art-wrap relative">
          <img
            aria-hidden
            alt=""
            src={product.image.replace("/products/", "/products/shadows/")}
            draggable={false}
            loading="lazy"
            decoding="async"
            className="art-shadow pointer-events-none absolute left-0 top-0 block h-auto w-full max-w-none select-none"
          />
          <img
            src={product.image}
            alt={alt}
            width={Math.round(product.ratio * 1000)}
            height={1000}
            draggable={false}
            loading="lazy"
            decoding="async"
            className="relative block h-auto w-full select-none"
          />
        </div>
      );
    }
    return (
      <div
        className="flex h-full w-full items-center justify-center p-[8%]"
        style={{ background: bg }}
      >
        <img
          src={product.image}
          alt={alt}
          width={Math.round(product.ratio * 1000)}
          height={1000}
          draggable={false}
          decoding="async"
          className="max-h-full max-w-full select-none object-contain"
        />
      </div>
    );
  }

  const a = MATERIAL_TONE[product.materials[0]];
  const b = product.secondary;
  const dark = shade(a, -0.12);
  const floor = 390;

  let shape: React.ReactNode = null;
  switch (product.type) {
    case "Sofas":
      shape = (
        <g>
          <rect x="70" y="250" width="260" height="95" rx="18" fill={a} />
          <rect
            x="85"
            y="190"
            width="230"
            height="80"
            rx="20"
            fill={shade(a, 0.04)}
          />
          <rect x="52" y="235" width="46" height="110" rx="18" fill={dark} />
          <rect x="302" y="235" width="46" height="110" rx="18" fill={dark} />
          <rect x="70" y="345" width="260" height="22" rx="4" fill={b} />
        </g>
      );
      break;
    case "Beds":
      shape = (
        <g>
          <rect x="60" y="170" width="280" height="110" rx="10" fill={b} />
          <rect
            x="60"
            y="270"
            width="280"
            height="64"
            rx="6"
            fill={shade(a, 0.05)}
          />
          <rect x="60" y="334" width="280" height="30" rx="4" fill={a} />
          <rect
            x="85"
            y="248"
            width="90"
            height="34"
            rx="12"
            fill={shade(b, 0.06)}
          />
          <rect
            x="225"
            y="248"
            width="90"
            height="34"
            rx="12"
            fill={shade(b, 0.06)}
          />
        </g>
      );
      break;
    case "Chairs":
      shape = (
        <g>
          <path
            d="M105 190 Q105 170 130 170 L270 170 Q295 170 295 190 L295 290 L105 290 Z"
            fill={b}
          />
          <rect x="95" y="280" width="210" height="50" rx="14" fill={a} />
          <rect x="108" y="330" width="14" height="58" rx="5" fill={dark} />
          <rect x="278" y="330" width="14" height="58" rx="5" fill={dark} />
        </g>
      );
      break;
    case "Tables":
      shape = (
        <g>
          <ellipse cx="200" cy="262" rx="130" ry="26" fill={shade(a, 0.05)} />
          <rect x="70" y="262" width="260" height="14" fill={a} />
          <rect
            x="178"
            y="276"
            width="44"
            height="106"
            fill={product.materials.length > 1 ? b : dark}
          />
          <rect x="145" y="372" width="110" height="14" rx="4" fill={dark} />
        </g>
      );
      break;
    case "Storage":
      shape = (
        <g>
          <rect x="85" y="150" width="230" height="225" rx="4" fill={a} />
          <line
            x1="200"
            y1="150"
            x2="200"
            y2="375"
            stroke={dark}
            strokeWidth="2"
          />
          {Array.from({ length: 6 }).map((_, i) => (
            <line
              key={i}
              x1={100 + i * 16}
              y1="165"
              x2={100 + i * 16}
              y2="360"
              stroke={dark}
              strokeWidth="1"
              opacity=".5"
            />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line
              key={i}
              x1={215 + i * 16}
              y1="165"
              x2={215 + i * 16}
              y2="360"
              stroke={dark}
              strokeWidth="1"
              opacity=".5"
            />
          ))}
          <rect x="190" y="250" width="3" height="40" fill={b} />
          <rect x="207" y="250" width="3" height="40" fill={b} />
        </g>
      );
      break;
    case "Lighting":
      shape = (
        <g>
          <path d="M150 140 L250 140 L275 230 L125 230 Z" fill={b} />
          <rect x="197" y="230" width="6" height="140" fill={a} />
          <ellipse cx="200" cy="378" rx="42" ry="8" fill={a} />
        </g>
      );
      break;
    default:
      shape = (
        <g>
          <path
            d="M165 170 Q165 150 200 150 Q235 150 235 170 Q235 200 262 260 Q275 330 200 372 Q125 330 138 260 Q165 200 165 170 Z"
            fill={a}
          />
          <ellipse cx="200" cy="152" rx="30" ry="6" fill={dark} />
        </g>
      );
  }

  if (bare) {
    return (
      <svg
        viewBox="40 130 320 270"
        role="img"
        aria-label={`${product.name} illustration`}
        className="block h-auto w-full"
        style={{ filter: "drop-shadow(10px 18px 14px rgba(40,30,20,.22))" }}
      >
        {shape}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 500"
      role="img"
      aria-label={`${product.name} illustration`}
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`bg-${product.slug}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={shade(bg, 0.025)} />
          <stop offset="1" stopColor={shade(bg, -0.03)} />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#bg-${product.slug})`} />
      <ellipse cx="205" cy={floor} rx="135" ry="13" fill="#000" opacity=".12" />
      {shape}
    </svg>
  );
}
