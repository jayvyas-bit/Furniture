// tempo:styles:start
import "../../src/app/globals.css";
import "./globals.css";
// tempo:styles:end
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head />
      <body>{children}</body>
    </html>
  );
}
