import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Heart } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { ShapedPhoto } from "@/components/Shapes";
import { PageHero, Section } from "@/components/ui";
import { FirstDays, Management } from "@/components/sections/About";

export async function generateMetadata(props: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await props.params;
  return pageMetadata(locale, "/about", "pages.about.title", "pages.about.lead");
}

const tints = ["bg-yellow", "bg-mint", "bg-pink", "bg-blue/30", "bg-cream", "bg-yellow"];

export default async function AboutPage() {
  const t = await getTranslations("pages.about");
  const beliefs = t.raw("beliefs") as { title: string; body: string }[];

  return (
    <>
      <PageHero title={t("title")} lead={t("lead")} tone="pink" media={<ShapedPhoto photo="activityArt" shape="blob" aspect="aspect-square" priority sizes="(min-width: 1024px) 380px, 80vw" />} />
      <Section labelledBy="beliefs-title">
        <h2 id="beliefs-title" className="text-2xl font-extrabold md:text-3xl">{t("beliefsTitle")}</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {beliefs.map((b, i) => (
            <li key={b.title} className="rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-charcoal/5">
              <span className={`inline-flex size-10 items-center justify-center rounded-full ${tints[i]}`}>
                <Heart aria-hidden className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-bold">{b.title}</h3>
              <p className="mt-1 text-charcoal/85">{b.body}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="cream">
        <Management />
      </Section>
      <Section tone="pink">
        <FirstDays />
      </Section>
    </>
  );
}
