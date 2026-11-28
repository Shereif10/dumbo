import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Clock } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { ShapedPhoto } from "@/components/Shapes";
import { PageHero, Section } from "@/components/ui";
import { Draft, DraftBlock } from "@/components/Draft";
import { Services } from "@/components/sections/Services";

export async function generateMetadata(props: PageProps<"/[locale]/services">): Promise<Metadata> {
  const { locale } = await props.params;
  return pageMetadata(locale, "/services", "pages.services.title", "pages.services.lead");
}

export default async function ServicesPage() {
  const t = await getTranslations();
  return (
    <>
      <PageHero title={t("pages.services.title")} lead={t("pages.services.lead")} tone="yellow" media={<ShapedPhoto photo="activityClay" shape="leaf" aspect="aspect-[4/5]" priority sizes="(min-width: 1024px) 380px, 80vw" />} />
      <Services withHeading={false} />
      <Section tone="cream">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[var(--radius-card)] bg-white p-7">
            <div className="flex items-center gap-3">
              <Clock aria-hidden className="size-6 text-ink-blue" />
              <h2 className="text-xl font-bold">{t("pages.services.hoursTitle")}</h2>
            </div>
            <ul className="mt-4 space-y-2 text-lg">
              <li>{t("hero.morning")}</li>
              <li>{t("hero.evening")}</li>
              <li className="flex flex-wrap items-center gap-2">{t("draft.days")} <Draft /></li>
            </ul>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-7">
            <h2 className="text-xl font-bold">{t("draft.academy.title")}</h2>
            <DraftBlock className="mt-4">
              <p>{t("draft.academy.body")}</p>
            </DraftBlock>
          </div>
        </div>
      </Section>
    </>
  );
}
