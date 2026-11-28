import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import { ShapedPhoto } from "@/components/Shapes";
import { PageHero, Section } from "@/components/ui";
import { Safety } from "@/components/sections/Safety";
import { FirstDays } from "@/components/sections/About";

export async function generateMetadata(props: PageProps<"/[locale]/safety">): Promise<Metadata> {
  const { locale } = await props.params;
  return pageMetadata(locale, "/safety", "pages.safety.title", "pages.safety.lead");
}

export default async function SafetyPage() {
  const t = await getTranslations("pages.safety");
  return (
    <>
      <PageHero title={t("title")} lead={t("lead")} tone="mint" media={<ShapedPhoto photo="learningMontessori" shape="arch" aspect="aspect-[4/5]" priority sizes="(min-width: 1024px) 380px, 80vw" />} />
      <Safety withHeading={false} />
      <Section tone="pink">
        <FirstDays />
      </Section>
    </>
  );
}
