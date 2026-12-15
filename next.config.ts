import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// Gives `next dev` the Worker bindings (D1, R2) and secrets (.dev.vars) through
// wrangler's local emulation, so dev behaves like the deployed Worker.
initOpenNextCloudflareForDev();

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    serverActions: {
      // Admin media uploads (photos resized in the browser, ad videos as-is) go through Server Actions.
      bodySizeLimit: "24mb",
    },
    // Optimize CSS delivery
    optimizeCss: true,
    // Enable optimized package imports
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  // NOTE: `cacheComponents` and `partialPrefetching` are intentionally disabled.
  // These experimental features turn on Next.js 16's cross-request "use cache"
  // dedupe and Partial Prerendering "postponed" streaming. On Cloudflare Workers
  // those paths share an in-flight render promise across requests; once the
  // request that started it ends, later requests for the same page (e.g. the
  // gallery/notice/testimonial pagination) fail with "This promise was created
  // by a request that has since ended" and the page can't load. This app reads
  // its dynamic content straight from D1 on every request and uses no "use cache"
  // directives, so neither flag provides any benefit here.
  // Optimize JavaScript chunks
  compress: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Security headers for every page. The CSP here only sets directives that can't break
  // the Google Maps / Street View embeds; a strict nonce-based script-src is a separate step.
  headers() {
    const securityHeaders = [
      {
        key: "Content-Security-Policy",
        value: "object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
      },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
      },
      ...(process.env.NODE_ENV === "production"
        ? [
            // Start short; once HTTPS is confirmed working everywhere, raise to 31536000.
            { key: "Strict-Transport-Security", value: "max-age=300; includeSubDomains" },
          ]
        : []),
    ];
    // Sign-in page and admin panel: never cached, never indexed.
    const privateHeaders = [
      { key: "Cache-Control", value: "no-store, max-age=0" },
      { key: "X-Robots-Tag", value: "noindex, nofollow" },
      { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
    ];
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/login", headers: privateHeaders },
      { source: "/admin/:path*", headers: privateHeaders },
      // Gallery images have a content hash in their file names (scripts/build-gallery-photos.cjs),
      // so browsers can keep them for a year instead of revalidating every photo on each visit.
      {
        source: "/gallery/:path*.webp",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },
  // Optimize production builds
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
};

export default nextConfig;
