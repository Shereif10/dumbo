import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { languageAlternates, ogImage, ogLocale } from "./seo";

/** Title/description, canonical, hreflang and Open Graph for an inner page. */
export async function pageMetadata(
  locale: string,
  path: string,
  titleKey: string,
  descriptionKey?: string,
): Promise<Metadata> {
  const t = await getTranslations({ locale });
  const brand = locale === "ar" ? "حضانة دامبو" : "DUMBO Nursery";
  const title = `${t(titleKey)} | ${brand}`;
  const description = descriptionKey ? t(descriptionKey) : undefined;
  return {
    title,
    description,
    alternates: { canonical: `/${locale}${path}`, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: brand,
      locale: ogLocale[locale],
      title,
      description,
      url: `/${locale}${path}`,
      images: [ogImage],
    },
  };
}
