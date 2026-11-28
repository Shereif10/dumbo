import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowRight, Check, DoorOpen, Sun } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { Section, buttonClass } from "@/components/ui";
import { Draft, DraftBlock } from "@/components/Draft";
import { programs, type ProgramKey } from "@/components/sections/Programs";
import { Backdrop, ShapedPhoto } from "@/components/Shapes";
import { bookHref } from "@/components/nav";

const keys = programs.map((p) => p.key) as readonly string[];
const isProgram = (s: string): s is ProgramKey => keys.includes(s);

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => keys.map((slug) => ({ locale, slug })));
}

export async function generateMetadata(props: PageProps<"/[locale]/programs/[slug]">): Promise<Metadata> {
  const { locale, slug } = await props.params;
  if (!isProgram(slug)) return {};
  return pageMetadata(locale, `/programs/${slug}`, `programs.items.${slug}.title`, `programs.items.${slug}.body`);
}

export default async function ProgramPage(props: PageProps<"/[locale]/programs/[slug]">) {
  const { slug } = await props.params;
  if (!isProgram(slug)) notFound();
  const t = await getTranslations();
  const program = programs.find((p) => p.key === slug)!;
  const focus = t.raw(`pages.programs.focus.${slug}`) as string[];
  const { Icon } = program;

  return (
    <>
      <section className={`relative overflow-hidden ${program.tone}`}>
        <span aria-hidden className="blob -end-20 -top-20 size-80 bg-offwhite opacity-60" />
        <div className="container-site relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.3fr_1fr]">
          <div>
          <Link href="/programs" className="inline-flex items-center gap-2 text-sm font-semibold hover:underline">
            <ArrowRight aria-hidden className="size-4 ltr:rotate-180" />
            {t("pages.programs.backToPrograms")}
          </Link>
          <div className="mt-6 flex items-center gap-4">
            <span className="inline-flex size-16 items-center justify-center rounded-2xl bg-white/70">
              <Icon aria-hidden className="size-9" />
            </span>
            {t(`programs.items.${slug}.name`) !== t(`programs.items.${slug}.title`) && (
              <p lang="en" className="font-semibold">{t(`programs.items.${slug}.name`)}</p>
            )}
          </div>
          <h1 className="mt-4 font-display text-[2.25rem] leading-tight font-extrabold md:text-[3.5rem]">
            {t(`programs.items.${slug}.title`)}
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">{t(`programs.items.${slug}.body`)}</p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="font-semibold">{t("programs.ageLabel")}:</span>
            <span className="text-lg">{t(`draft.ages.${slug}`)}</span>
            <Draft />
          </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm lg:me-0">
            <Backdrop className="-inset-4 bg-offwhite/70" />
            <ShapedPhoto photo={program.photo} shape="arch" aspect="aspect-[4/5]" priority className="relative" sizes="(min-width: 1024px) 380px, 80vw" />
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-[var(--radius-card)] bg-white p-7 ring-1 ring-charcoal/5">
            <h2 className="text-2xl font-extrabold">{t("pages.programs.focusTitle")}</h2>
            <ul className="mt-5 space-y-3">
              {focus.map((f) => (
                <li key={f} className="flex gap-3">
                  <Check aria-hidden className="mt-1.5 size-4 shrink-0 text-ink-blue" />
                  <span className="text-lg">{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-6">
            <div className="rounded-[var(--radius-card)] bg-cream p-7">
              <div className="flex items-center gap-3">
                <DoorOpen aria-hidden className="size-6 text-ink-blue" />
                <h2 className="text-xl font-bold">{t("pages.programs.roomTitle")}</h2>
              </div>
              <p className="mt-3">{t(`pages.programs.rooms.${slug}`)}</p>
            </div>
            <DraftBlock className="bg-cream">
              <div className="flex items-center gap-3">
                <Sun aria-hidden className="size-6 text-ink-blue" />
                <h2 className="text-xl font-bold">{t("pages.programs.dayTitle")}</h2>
              </div>
              <ol className="mt-4 divide-y divide-charcoal/10">
                {(t.raw(`draft.schedule.${slug}`) as [string, string][]).map(([time, what]) => (
                  <li key={time} className="grid grid-cols-[4rem_1fr] gap-3 py-2">
                    <span dir="ltr" className="font-bold text-ink-blue text-start">{time}</span>
                    <span>{what}</span>
                  </li>
                ))}
              </ol>
            </DraftBlock>
          </div>
        </div>
        <Link href={bookHref} className={buttonClass("primary", "mt-10")}>
          {t("common.bookVisit")}
        </Link>
      </Section>
    </>
  );
}
