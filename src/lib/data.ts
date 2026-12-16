// Placeholder catalogue. Replace names, copy and imagery with real content.

export const BRAND = {
  name: "Aurelle",
  tagline: "Atelier for considered living",
};

export type ProductType =
  "Sofas" | "Beds" | "Chairs" | "Tables" | "Storage" | "Lighting" | "Decor";

export type Room = "Living" | "Dining" | "Bedroom";

export type Material =
  "Oak" | "Walnut" | "Stone" | "Boucle" | "Linen" | "Brass";

export const PRODUCT_TYPES: ProductType[] = [
  "Sofas",
  "Chairs",
  "Tables",
  "Storage",
];
export const ROOMS: Room[] = ["Living", "Dining", "Bedroom"];
export const MATERIALS: Material[] = ["Walnut", "Stone", "Linen"];

export const MATERIAL_TONE: Record<Material, string> = {
  Oak: "#C9A678",
  Walnut: "#6B4A32",
  Stone: "#9A968E",
  Boucle: "#E8E1D3",
  Linen: "#D5CAB5",
  Brass: "#B08D57",
};

export type Collection = {
  slug: string;
  name: string;
  description: string;
  tone: string; // tile background
};

export const COLLECTIONS: Collection[] = [
  {
    slug: "stone-walnut",
    name: "Stone & Walnut",
    description: "Honed travertine set into hand-finished walnut.",
    tone: "#E4DED2",
  },
  {
    slug: "linen-walnut",
    name: "Linen & Walnut",
    description: "Deep, textured linen on sculpted walnut frames.",
    tone: "#E9DCC6",
  },
  {
    slug: "walnut-studio",
    name: "Walnut Studio",
    description: "Solid walnut pieces with presence and quiet joinery.",
    tone: "#D9CCBD",
  },
];

export type Product = {
  slug: string;
  name: string;
  collection: string; // Collection.slug
  type: ProductType;
  rooms: Room[];
  materials: Material[]; // first is the hero material
  secondary: string; // accent colour used in placeholder art
  image: string; // transparent cut-out, /public/products
  ratio: number; // image width / height
  scale?: number; // on-screen size relative to the largest piece
  room?: string; // optional styled photo shown as a second view, /public/products/rooms
  customizable: boolean;
  isNew?: boolean;
  summary: string;
};

export const PRODUCTS: Product[] = [
  {
    slug: "sela-sofa",
    name: "Sela Sofa",
    collection: "linen-walnut",
    type: "Sofas",
    rooms: ["Living"],
    materials: ["Linen", "Walnut"],
    secondary: "#D5CAB5",
    image: "/products/sela-sofa.webp",
    room: "/products/rooms/sela-sofa.webp",
    ratio: 2.164,
    scale: 1,
    customizable: true,
    isNew: true,
    summary: "A low, curved three-seater wrapped in linen on a walnut plinth.",
  },
  {
    slug: "halden-sectional",
    name: "Halden Sectional",
    collection: "linen-walnut",
    type: "Sofas",
    rooms: ["Living"],
    materials: ["Linen", "Walnut"],
    secondary: "#D5CAB5",
    image: "/products/halden-sectional.webp",
    room: "/products/rooms/halden-sectional.webp",
    ratio: 2.59,
    scale: 1,
    customizable: true,
    summary: "Deep linen cushions with a walnut-wrapped arm and chaise.",
  },
  {
    slug: "tola-lounge-chair",
    name: "Tola Lounge Chair",
    collection: "linen-walnut",
    type: "Chairs",
    rooms: ["Living", "Bedroom"],
    materials: ["Walnut", "Linen"],
    secondary: "#D5CAB5",
    image: "/products/tola-lounge-chair.webp",
    room: "/products/rooms/tola-lounge-chair.webp",
    ratio: 1.245,
    scale: 0.62,
    customizable: true,
    isNew: true,
    summary: "Sculpted walnut arms with an easy, upholstered seat.",
  },
  {
    slug: "lio-dining-chair",
    name: "Lio Dining Chair",
    collection: "linen-walnut",
    type: "Chairs",
    rooms: ["Dining"],
    materials: ["Walnut", "Linen"],
    secondary: "#D5CAB5",
    image: "/products/lio-dining-chair.webp",
    room: "/products/rooms/lio-dining-chair.webp",
    ratio: 0.795,
    scale: 0.46,
    customizable: true,
    summary: "A slender walnut frame with dovetailed joinery and a linen seat.",
  },
  {
    slug: "arden-dining-table",
    name: "Arden Dining Table",
    collection: "walnut-studio",
    type: "Tables",
    rooms: ["Dining"],
    materials: ["Walnut"],
    secondary: "#D5CAB5",
    image: "/products/arden-dining-table.webp",
    room: "/products/rooms/arden-dining-table.webp",
    ratio: 2.292,
    scale: 0.95,
    customizable: true,
    summary: "Seats six to ten. Made to your length and finish.",
  },
  {
    slug: "kora-sideboard",
    name: "Kora Sideboard",
    collection: "walnut-studio",
    type: "Storage",
    rooms: ["Living", "Dining"],
    materials: ["Walnut"],
    secondary: "#D5CAB5",
    image: "/products/kora-sideboard.webp",
    room: "/products/rooms/kora-sideboard.webp",
    ratio: 2.219,
    scale: 0.92,
    customizable: true,
    summary: "Four rounded walnut doors with concealed finger pulls.",
  },
  {
    slug: "dune-coffee-table",
    name: "Dune Coffee Table",
    collection: "stone-walnut",
    type: "Tables",
    rooms: ["Living"],
    materials: ["Walnut", "Stone"],
    secondary: "#D5CAB5",
    image: "/products/dune-coffee-table.webp",
    room: "/products/rooms/dune-coffee-table.webp",
    ratio: 2.194,
    scale: 0.8,
    customizable: true,
    summary: "A sculpted walnut top with an inlaid travertine pool.",
  },
  {
    slug: "monte-side-table",
    name: "Monte Side Table",
    collection: "stone-walnut",
    type: "Tables",
    rooms: ["Living", "Bedroom"],
    materials: ["Stone", "Walnut"],
    secondary: "#D5CAB5",
    image: "/products/monte-side-table.webp",
    room: "/products/rooms/monte-side-table.webp",
    ratio: 0.872,
    scale: 0.42,
    customizable: false,
    summary: "A honed travertine top on a turned walnut pedestal.",
  },
  {
    slug: "vero-console",
    name: "Vero Console",
    collection: "stone-walnut",
    type: "Tables",
    rooms: ["Living", "Dining"],
    materials: ["Stone", "Walnut"],
    secondary: "#D5CAB5",
    image: "/products/vero-console.webp",
    room: "/products/rooms/vero-console.webp",
    ratio: 1.42,
    scale: 0.8,
    customizable: true,
    summary: "A travertine slab resting on tapering walnut legs.",
  },
  {
    slug: "sora-bedside-table",
    name: "Sora Bedside Table",
    collection: "stone-walnut",
    type: "Storage",
    rooms: ["Bedroom"],
    materials: ["Walnut", "Stone"],
    secondary: "#D5CAB5",
    image: "/products/sora-bedside-table.webp",
    room: "/products/rooms/sora-bedside-table.webp",
    ratio: 1.064,
    scale: 0.44,
    customizable: true,
    summary: "A soft-cornered walnut drawer and shelf under a travertine top.",
  },
];

export function collectionBySlug(slug: string) {
  return COLLECTIONS.find((c) => c.slug === slug);
}
