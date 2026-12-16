import type { Metadata } from "next";
import { brandFont, serifFont } from "@/lib/fonts";
import { BRAND } from "@/lib/data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CursorLight } from "@/components/CursorLight";
import { Magnetic } from "@/components/Magnetic";
import "./globals.css";

export const metadata: Metadata = {
  title: `${BRAND.name} — ${BRAND.tagline}`,
  description:
    "Considered furniture and home decor, made to order and personalised for your home.",
};

// Runs before first paint so the saved / system theme never flashes.
const THEME_INIT = `try{var t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${brandFont.variable} ${serifFont.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body className="min-h-full flex flex-col">
        <div className="scroll-bar" aria-hidden />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <CursorLight />
        <Magnetic />
      </body>
    </html>
  );
}
