import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import { ShapedPhoto } from "@/components/Shapes";
import { PageHero } from "@/components/ui";
import { Learning } from "@/components/sections/Learning";
import { Facilities } from "@/components/sections/Facilities";

export async function generateMetadata(props: PageProps<"/[locale]/learning">): Promise<Metadata> {
  const { locale } = await props.params;
  return pageMetadata(locale, "/learning", "pages.learning.title", "pages.learning.lead");
}

export default async function LearningPage() {
  const t = await getTranslations("pages.learning");
  return (
    <>
      <PageHero title={t("title")} lead={t("lead")} tone="blue" media={<ShapedPhoto photo="activityStory" shape="arch" aspect="aspect-[4/5]" priority sizes="(min-width: 1024px) 380px, 80vw" />} />
      <Learning withHeading={false} />
      <Facilities moreHref="/facilities" />
    </>
  );
}
