import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { indexablePaths, siteUrl } from "@/lib/seo";

// Required for the static (GitHub Pages) export.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePaths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path === "/privacy" ? 0.2 : 0.7,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, `${siteUrl}/${l}${path}`])),
      },
    })),
  );
}
