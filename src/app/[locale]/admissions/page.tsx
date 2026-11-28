import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ChevronDown } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/metadata";
import { ShapedPhoto } from "@/components/Shapes";
import { PageHero, Section, buttonClass } from "@/components/ui";
import { DraftBlock } from "@/components/Draft";
import { bookHref } from "@/components/nav";

export async function generateMetadata(props: PageProps<"/[locale]/admissions">): Promise<Metadata> {
  const { locale } = await props.params;
  return pageMetadata(locale, "/admissions", "pages.admissions.title", "pages.admissions.lead");
}

export default async function AdmissionsPage() {
  const t = await getTranslations();
  const steps = t.raw("pages.admissions.steps") as { title: string; body: string }[];
  const faq = t.raw("pages.admissions.faq") as { q: string; a: string }[];

  return (
    <>
      <PageHero title={t("pages.admissions.title")} lead={t("pages.admissions.lead")} tone="blue" media={<ShapedPhoto photo="teamCircle" shape="circle" aspect="aspect-square" priority sizes="(min-width: 1024px) 380px, 80vw" />} />

      <Section labelledBy="steps-title">
        <h2 id="steps-title" className="text-2xl font-extrabold md:text-3xl">{t("pages.admissions.stepsTitle")}</h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-charcoal/5">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-charcoal font-bold text-yellow">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
              <p className="mt-1 text-charcoal/85">{s.body}</p>
            </li>
          ))}
        </ol>
        <Link href={bookHref} className={buttonClass("primary", "mt-8")}>
          {t("common.bookVisit")}
        </Link>
      </Section>

      <Section tone="cream">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[var(--radius-card)] bg-white p-7">
            <h2 className="text-xl font-bold">{t("pages.admissions.whoTitle")}</h2>
            <p className="mt-3 text-lg">{t("pages.admissions.whoBody")}</p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-7">
            <h2 className="text-xl font-bold">{t("pages.admissions.detailsTitle")}</h2>
            <DraftBlock className="mt-5">
              <h3 className="font-bold">{t("pages.admissions.details.ages")}</h3>
              <ul className="mt-2 space-y-1">
                {(["baby", "toddler", "preschool"] as const).map((k) => (
                  <li key={k}>
                    <span className="font-semibold">{t(`programs.items.${k}.title`)}:</span> {t(`draft.ages.${k}`)}
                  </li>
                ))}
              </ul>
              <h3 className="mt-5 font-bold">{t("pages.admissions.details.documents")}</h3>
              <ul className="mt-2 list-disc space-y-1 ps-5">
                {(t.raw("draft.documents") as string[]).map((doc) => (
                  <li key={doc}>{doc}</li>
                ))}
              </ul>
              <h3 className="mt-5 font-bold">{t("pages.admissions.details.fees")}</h3>
              <p className="mt-2">{t("draft.fees")}</p>
            </DraftBlock>
          </div>
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <h2 id="faq-title" className="text-2xl font-extrabold md:text-3xl">{t("pages.admissions.faqTitle")}</h2>
        <div className="mt-8 max-w-3xl divide-y divide-charcoal/10 rounded-[var(--radius-card)] bg-white px-6 ring-1 ring-charcoal/5">
          {faq.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown aria-hidden className="size-5 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-charcoal/85">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
