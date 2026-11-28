import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/ui";
import { Facilities } from "@/components/sections/Facilities";
import { Safety } from "@/components/sections/Safety";

export async function generateMetadata(props: PageProps<"/[locale]/facilities">): Promise<Metadata> {
  const { locale } = await props.params;
  return pageMetadata(locale, "/facilities", "pages.facilities.title", "pages.facilities.lead");
}

export default async function FacilitiesPage() {
  const t = await getTranslations("pages.facilities");
  return (
    <>
      <PageHero title={t("title")} lead={t("lead")} tone="cream" />
      <Facilities withHeading={false} />
      <Safety moreHref="/safety" />
    </>
  );
}
