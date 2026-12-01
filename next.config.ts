import type { NextConfig } from "next";

/**
 * Security headers applied to every route.
 * CSP is kept permissive enough for next/font, next/image and Supabase calls
 * made from the server only (the browser never talks to Supabase directly).
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    // Serve modern formats; PNG masters in /public stay the high-res source.
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75, 90],
    deviceSizes: [360, 640, 828, 1080, 1280, 1600, 1920],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  turbopack: {
    // Pin the workspace root (a stray lockfile in the home folder confuses detection).
    root: process.cwd(),
    rules: {
      // Tailwind only processes the global entry stylesheet. CSS Modules used by
      // the showcases are left to Turbopack's built-in CSS Modules pipeline.
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
