import type { NextConfig } from "next";

/* Security headers — applied to every route (Vercel adds HSTS at the edge
   once the domain has HTTPS, which is automatic). CSP is intentionally
   not set yet: it fights Tailwind's inline styles; revisit later. */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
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
