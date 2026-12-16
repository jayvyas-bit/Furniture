// Set NEXT_PUBLIC_SITE_URL in production; used for canonical, sitemap and share cards.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
