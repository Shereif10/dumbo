import { routing } from "@/i18n/routing";

/** Public origin of the site. Set NEXT_PUBLIC_SITE_URL in production. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** Every indexable path (without locale prefix). */
export const indexablePaths = [
  "",
  "/about",
  "/programs",
  "/programs/baby",
  "/programs/toddler",
  "/programs/nursery",
  "/programs/preschool",
  "/learning",
  "/facilities",
  "/safety",
  "/services",
  "/admissions",
  "/contact",
  "/gallery",
  "/privacy",
] as const;

export const ogLocale: Record<string, string> = { ar: "ar_EG", en: "en_US" };

/** hreflang map for a path, including x-default (the default locale). */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`])),
    "x-default": `/${routing.defaultLocale}${path}`,
  };
}

/** Preview builds (e.g. the GitHub Pages review copy) must not be indexed. */
export const noIndex = process.env.SITE_NOINDEX === "true";

export const ogImage = { url: `${siteUrl}/og.png`, width: 1200, height: 630, alt: "DUMBO Nursery" };
