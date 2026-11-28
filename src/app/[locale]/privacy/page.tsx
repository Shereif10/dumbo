import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import { PageHero, Section } from "@/components/ui";
import { Draft, DraftBlock } from "@/components/Draft";

export async function generateMetadata(props: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = await props.params;
  return pageMetadata(locale, "/privacy", "pages.privacy.title");
}

/** Index of the "how long we keep it" section, which still needs the nursery's decision. */
const RETENTION_SECTION = 2;

export default async function PrivacyPage() {
  const t = await getTranslations();
  const sections = t.raw("pages.privacy.sections") as { title: string; body: string }[];
  return (
    <>
      <PageHero title={t("pages.privacy.title")} tone="cream">
        <p className="mt-4 flex flex-wrap items-center gap-2 font-semibold">
          <Draft />
          {t("pages.privacy.draftNote")}
        </p>
      </PageHero>
      <Section>
        <div className="max-w-3xl space-y-8">
          {sections.map((s, i) => (
            <section key={s.title}>
              <h2 className="text-xl font-bold">{s.title}</h2>
              {i === RETENTION_SECTION ? (
                <DraftBlock className="mt-3">
                  <p className="text-lg">{t("draft.retention")}</p>
                </DraftBlock>
              ) : (
                <p className="mt-2 text-lg">{s.body}</p>
              )}
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
