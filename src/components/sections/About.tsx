import { getTranslations } from "next-intl/server";
import { GraduationCap, MessagesSquare, UserRound } from "lucide-react";
import { Backdrop, ShapedPhoto } from "../Shapes";
import { DisplayHeading, Eyebrow, MoreLink, Section } from "../ui";
import { DraftBlock } from "../Draft";

/** First days / safe separation: photo + text. */
export async function FirstDays({ index }: { index?: number }) {
  const t = await getTranslations();
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <figure className="relative mx-auto w-full max-w-lg">
        <Backdrop className="-inset-4 bg-yellow/70" />
        <ShapedPhoto photo="firstDaysBackpack" shape="circle" aspect="aspect-square" className="relative" sizes="(min-width: 1024px) 40vw, 85vw" />
      </figure>
      <div>
        <Eyebrow index={index}>{t("firstDays.eyebrow")}</Eyebrow>
        <DisplayHeading>{t("firstDays.title")}</DisplayHeading>
        <p className="mt-5 text-lg md:text-xl">{t("firstDays.body")}</p>
        <DraftBlock className="mt-8 bg-white/60">
          <p className="font-bold">{t("firstDays.pendingNote")}</p>
          <ol className="mt-3 space-y-3">
            {(t.raw("draft.firstDaysSteps") as { title: string; body: string }[]).map((s, i) => (
              <li key={s.title} className="flex gap-3">
                <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-charcoal text-sm font-bold text-yellow">{i + 1}</span>
                <p><span className="font-bold">{s.title}: </span>{s.body}</p>
              </li>
            ))}
          </ol>
        </DraftBlock>
      </div>
    </div>
  );
}

/** Kept for pages that show first days in a card. */
export async function FirstDaysCard() {
  return (
    <div className="rounded-[var(--radius-media)] bg-offwhite p-7 md:p-10">
      <FirstDays />
    </div>
  );
}

/** Management: photo on a pink circle + manager profile (Figma section 07). */
export async function Management({ index }: { index?: number }) {
  const t = await getTranslations();
  const quals = t.raw("management.qualifications") as string[];
  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <figure className="relative mx-auto w-full max-w-lg">
        <Backdrop className="-top-6 -start-8 size-[85%] bg-pink" />
        <ShapedPhoto photo="teamCircle" shape="soft" aspect="aspect-[4/3]" className="relative" sizes="(min-width: 1024px) 40vw, 90vw" />
        <figcaption className="mt-4 ps-4 text-sm font-medium text-charcoal/80">{t("home.peopleCaption")}</figcaption>
      </figure>
      <div>
        <Eyebrow index={index}>{t("management.eyebrow")}</Eyebrow>
        <DisplayHeading>{t("management.title")}</DisplayHeading>
        <div className="mt-7 flex items-center gap-4">
          {/* Portrait slot — only with the manager's approval. */}
          <span className="inline-flex size-16 items-center justify-center rounded-full bg-yellow">
            <UserRound aria-hidden className="size-8" />
          </span>
          <div>
            <p lang="en" className="text-xl font-bold">{t("management.name")}</p>
            <p className="text-charcoal/80">{t("management.role")}</p>
          </div>
        </div>
        <ul className="mt-6 space-y-3">
          {quals.map((q) => (
            <li key={q} className="flex gap-3">
              <GraduationCap aria-hidden className="mt-1 size-5 shrink-0 text-ink-blue" />
              <span>{q}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex gap-3 rounded-[var(--radius-card)] bg-cream p-5">
          <MessagesSquare aria-hidden className="mt-1 size-5 shrink-0 text-ink-blue" />
          <div>
            <p className="font-bold">{t("management.communicationTitle")}</p>
            <p>{t("management.communication")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Kept for the About page grid. */
export async function ManagementCard() {
  return (
    <div className="rounded-[var(--radius-media)] bg-white p-7 md:p-10">
      <Management />
    </div>
  );
}

/** Homepage: first days + management. */
export async function About({ moreHref }: { moreHref?: string }) {
  const t = await getTranslations("common");
  return (
    <>
      <Section id="first-days" tone="pink">
        <FirstDays index={7} />
      </Section>
      <Section id="about">
        <Management index={8} />
        {moreHref && <MoreLink href={moreHref}>{t("readMore")}</MoreLink>}
      </Section>
    </>
  );
}

