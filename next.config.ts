import type { NextConfig } from "next";
import tempoNextjsPlugin from "tempo-sdk/nextjs";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default tempoNextjsPlugin()(nextConfig as never) as NextConfig;
