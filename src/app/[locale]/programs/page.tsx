import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import { ShapedPhoto } from "@/components/Shapes";
import { PageHero } from "@/components/ui";
import { Programs } from "@/components/sections/Programs";
import { Learning } from "@/components/sections/Learning";

export async function generateMetadata(props: PageProps<"/[locale]/programs">): Promise<Metadata> {
  const { locale } = await props.params;
  return pageMetadata(locale, "/programs", "pages.programs.title", "pages.programs.lead");
}

export default async function ProgramsPage() {
  const t = await getTranslations("pages.programs");
  return (
    <>
      <PageHero title={t("title")} lead={t("lead")} tone="yellow" media={<ShapedPhoto photo="programPreschool" shape="blob" aspect="aspect-square" priority sizes="(min-width: 1024px) 380px, 80vw" />} />
      <Programs withHeading={false} />
      <Learning moreHref="/learning" />
    </>
  );
}
