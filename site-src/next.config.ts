import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Built as plain pages and served from the main alfemaatlas.com project (public/), next to the Smart TMS and /api.
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
