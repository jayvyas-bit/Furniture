import { Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";

// Single place to change the brand typeface.
// Stand-in for TWK Lausanne (commercial). To switch later, replace this
// with `next/font/local` pointing at the licensed .woff2 files.
export const brandFont = Hanken_Grotesk({
  variable: "--font-brand",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

// Editorial serif, used sparingly for one italic phrase per page.
export const serifFont = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["italic"],
  display: "swap",
});
