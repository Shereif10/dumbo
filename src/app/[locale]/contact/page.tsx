import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Clock, MapPin, Phone } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { ShapedPhoto } from "@/components/Shapes";
import { site, telHref } from "@/config/site";
import { PageHero, Section } from "@/components/ui";
import { Draft } from "@/components/Draft";
import { Visit } from "@/components/sections/Visit";

export async function generateMetadata(props: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await props.params;
  return pageMetadata(locale, "/contact", "pages.contact.title", "pages.contact.lead");
}

export default async function ContactPage() {
  const t = await getTranslations();
  return (
    <>
      <PageHero title={t("pages.contact.title")} lead={t("pages.contact.lead")} tone="mint" media={<ShapedPhoto photo="firstDaysBackpack" shape="circle" aspect="aspect-square" priority sizes="(min-width: 1024px) 380px, 80vw" />} />
      <Visit />
      <Section labelledBy="details-title">
        <h2 id="details-title" className="text-2xl font-extrabold">{t("pages.contact.detailsTitle")}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-charcoal/5">
            <MapPin aria-hidden className="size-6 text-ink-blue" />
            <h3 className="mt-3 font-bold">{t("footer.addressLabel")}</h3>
            <p className="mt-1">{t("footer.address")}</p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-charcoal/5">
            <Clock aria-hidden className="size-6 text-ink-blue" />
            <h3 className="mt-3 font-bold">{t("footer.hoursLabel")}</h3>
            <p className="mt-1">{t("hero.morning")}</p>
            <p>{t("hero.evening")}</p>
            <p className="mt-1 flex flex-wrap items-center gap-2">{t("draft.days")} <Draft /></p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-charcoal/5">
            <Phone aria-hidden className="size-6 text-ink-blue" />
            <h3 className="mt-3 font-bold">{t("footer.contactLabel")}</h3>
            <ul className="mt-1 space-y-1">
              {site.phones.map((p) => (
                <li key={p.key} className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-sm text-charcoal/70">{t(`pages.contact.${p.key}`)}:</span>
                  <a dir="ltr" href={telHref(p.number)} className="font-semibold text-ink-blue hover:underline">
                    {p.number}
                  </a>
                </li>
              ))}
              {site.email ? (
                <li dir="ltr" className="text-start">{site.email}</li>
              ) : (
                <li className="flex flex-wrap items-center gap-2">
                  <span dir="ltr">{t("draft.email")}</span>
                  <Draft />
                </li>
              )}
            </ul>
          </div>
        </div>
        {/* Map: approximate area until the exact Google Maps pin is provided. */}
        <div className="relative mt-5 overflow-hidden rounded-[var(--radius-media)] bg-cream">
          {site.mapsUrl ? (
            <a href={site.mapsUrl} className="block p-10 text-center font-semibold text-ink-blue underline">{t("pages.contact.mapPending")}</a>
          ) : (
            <>
              <iframe
                title={t("draft.mapNote")}
                src="https://maps.google.com/maps?q=%D8%A8%D9%86%D9%87%D8%A7%20%D8%A7%D9%84%D8%AC%D8%AF%D9%8A%D8%AF%D8%A9&z=14&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[16/9] w-full border-0 md:aspect-[16/7]"
              />
              <p className="absolute start-4 top-4 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-sm font-semibold shadow">
                <Draft />
                {t("draft.mapNote")}
              </p>
            </>
          )}
        </div>
      </Section>
    </>
  );
}
