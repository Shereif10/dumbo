import type { MetadataRoute } from "next";
import { noIndex, siteUrl } from "@/lib/seo";

// Required for the static (GitHub Pages) export.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Keep non-production deployments (previews, staging) out of search results.
  const isProduction =
    !noIndex &&
    (process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : process.env.NODE_ENV === "production");

  return {
    rules: isProduction ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
