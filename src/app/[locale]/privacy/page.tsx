import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import { PageHero, Section } from "@/components/ui";

export async function generateMetadata(props: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = await props.params;
  return pageMetadata(locale, "/privacy", "pages.privacy.title");
}

export default async function PrivacyPage() {
  const t = await getTranslations();
  const sections = t.raw("pages.privacy.sections") as { title: string; body: string }[];
  return (
    <>
      <PageHero title={t("pages.privacy.title")} tone="cream" />
      <Section>
        <div className="max-w-3xl space-y-8">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-xl font-bold">{s.title}</h2>
              <p className="mt-2 text-lg">{s.body}</p>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
