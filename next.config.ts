import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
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
  /* Images: all assets are self-hosted under /public/images by
     scripts/fetch-images.sh (licence record: design/CREDITS.md).
     next/image optimises and serves them from our own domain — no
     third-party image requests at runtime. */
};

export default nextConfig;
