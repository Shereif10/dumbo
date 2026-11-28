import type { Metadata } from "next";
import { Playpen_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { localeDirection, routing } from "@/i18n/routing";
import { languageAlternates, noIndex, ogImage, ogLocale, siteUrl } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { Sparks } from "@/components/fx/Sparks";
import "../globals.css";
import { asset } from "@/lib/asset";

// One family covers both Arabic and Latin (brand guideline: Playpen Sans).
const playpen = Playpen_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-playpen",
  display: "swap",
  adjustFontFallback: false, // Next has no metrics for this family yet
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(
  props: LayoutProps<"/[locale]">,
): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const siteName = locale === "ar" ? "حضانة دامبو" : "DUMBO Nursery";
  return {
    metadataBase: new URL(siteUrl),
    ...(noIndex && { robots: { index: false, follow: false } }),
    title: t("title"),
    description: t("description"),
    applicationName: siteName,
    icons: { icon: asset("/brand/dumbo-monogram-white.svg") },
    alternates: { canonical: `/${locale}`, languages: languageAlternates("") },
    openGraph: {
      type: "website",
      siteName,
      locale: ogLocale[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      title: t("title"),
      description: t("description"),
      url: `/${locale}`,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", images: [ogImage.url] },
  };
}

export default async function LocaleLayout(props: LayoutProps<"/[locale]">) {
  const { locale } = await props.params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "common" });

  return (
    <html lang={locale} dir={localeDirection[locale]} className={playpen.variable}>
      <body className="min-h-dvh pb-[72px] md:pb-0">
        <NextIntlClientProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-charcoal focus:px-4 focus:py-2 focus:text-white"
          >
            {t("skip")}
          </a>
          <Sparks>
            <Header />
            <main id="main">{props.children}</main>
            <Footer />
            <MobileActionBar />
          </Sparks>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
