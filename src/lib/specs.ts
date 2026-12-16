import type { Product, ProductType } from "./data";

// Placeholder specifications, derived from product type.
// Replace with real per-product data when available.

type Dims = { w: number; d: number; h: number };

const DIMS: Record<ProductType, Dims> = {
  Sofas: { w: 240, d: 98, h: 72 },
  Beds: { w: 180, d: 215, h: 95 },
  Chairs: { w: 78, d: 82, h: 76 },
  Tables: { w: 220, d: 100, h: 74 },
  Storage: { w: 180, d: 45, h: 80 },
  Lighting: { w: 38, d: 38, h: 160 },
  Decor: { w: 22, d: 22, h: 38 },
};

export type Spec = { label: string; value: string };

export function specsFor(p: Product): Spec[] {
  const d = DIMS[p.type];
  return [
    { label: "Dimensions", value: `W ${d.w} × D ${d.d} × H ${d.h} cm` },
    { label: "Materials", value: p.materials.join(", ") },
    { label: "Made in", value: "Placeholder workshop" },
    {
      label: "Lead time",
      value: p.customizable ? "10–14 weeks, made to order" : "6–8 weeks",
    },
    {
      label: "Personalisation",
      value: p.customizable
        ? "Size, finish and fabric on request"
        : "Finish on request",
    },
    { label: "Care", value: "Wipe clean. Re-oil yearly. Care guide included." },
  ];
}
