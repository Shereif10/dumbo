import { getTranslations } from "next-intl/server";
import { intlPhone, site } from "@/config/site";
import { siteUrl } from "@/lib/seo";

/**
 * schema.org ChildCare (a LocalBusiness) for the nursery.
 * Only confirmed facts. Opening days and geo coordinates are added once
 * the nursery confirms them (openingHoursSpecification needs days of the week).
 */
export async function StructuredData({ locale }: { locale: string }) {
  const t = await getTranslations({ locale });
  const sameAs = [site.instagram, site.facebook].filter(Boolean);

  const data = {
    "@context": "https://schema.org",
    "@type": "ChildCare",
    "@id": `${siteUrl}/#nursery`,
    name: locale === "ar" ? "حضانة دامبو" : "DUMBO Nursery",
    alternateName: locale === "ar" ? "DUMBO Nursery" : "حضانة دامبو",
    slogan: t("footer.tagline"),
    description: t("meta.description"),
    url: `${siteUrl}/${locale}`,
    logo: `${siteUrl}/brand/dumbo-lockup-blue.svg`,
    image: `${siteUrl}/og.png`,
    inLanguage: locale,
    knowsLanguage: ["ar", "en", "fr", "de"],
    address: {
      "@type": "PostalAddress",
      streetAddress: t("footer.address"),
      addressLocality: locale === "ar" ? "بنها الجديدة" : "New Banha",
      addressRegion: locale === "ar" ? "القليوبية" : "Qalyubia",
      addressCountry: "EG",
    },
    ...(site.phones.length ? { telephone: site.phones.map((p) => intlPhone(p.number)) } : {}),
    ...(site.email ? { email: site.email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
