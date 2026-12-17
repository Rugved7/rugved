import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // plain files in out/, for Cloudflare Pages
  images: { unoptimized: true },
  experimental: { useCache: true },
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
