import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/**
 * GITHUB_PAGES=true builds a fully static copy for GitHub Pages:
 * - served under /dumbo (project page), so basePath + asset() prefix
 * - no server: no proxy, no image optimisation, no Server Actions
 *   (the booking action is swapped for a stub that points to WhatsApp/phone)
 */
const isPages = process.env.GITHUB_PAGES === "true";
// "/" means the site sits at the domain root (Firebase / custom domain).
const pagesBase = process.env.PAGES_BASE_PATH ?? "/dumbo";
const basePath = isPages && pagesBase !== "/" ? pagesBase : "";

const nextConfig: NextConfig = {
  ...(isPages && {
    output: "export",
    ...(basePath && { basePath }),
    trailingSlash: true,
    images: { unoptimized: true },
  }),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
    ...(isPages && {
      resolveAlias: { "@/app/actions/booking": "./src/app/actions/booking.static.ts" },
    }),
  },
};

export default withNextIntl(nextConfig);
