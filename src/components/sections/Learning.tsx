import { getTranslations } from "next-intl/server";
import { BookOpen, Dumbbell, FlaskConical, Hand, Palette, Users } from "lucide-react";
import type { PhotoKey } from "@/config/photos";
import { Flower, ShapedPhoto, Sticker } from "../Shapes";
import { DisplayHeading, Eyebrow, MoreLink, Section } from "../ui";

const subjects = ["montessori", "english", "arabic", "german", "math", "science", "stem", "pe", "values", "social", "problemSolving"] as const;

const activities = [
  { key: "art", Icon: Palette },
  { key: "sensory", Icon: Hand },
  { key: "movement", Icon: Dumbbell },
  { key: "story", Icon: BookOpen },
  { key: "group", Icon: Users },
  { key: "explore", Icon: FlaskConical },
] as const;

/** Three photo moments under "Small moments. Big development." (Figma section 04). */
const moments: { key: "art" | "story" | "group"; photo: PhotoKey; shape: "blob" | "leaf" | "arch"; offset: string }[] = [
  { key: "art", photo: "activityArt", shape: "leaf", offset: "md:mt-10" },
  { key: "story", photo: "activityStory", shape: "arch", offset: "" },
  { key: "group", photo: "activityClay", shape: "blob", offset: "md:mt-16" },
];

export async function Learning({ withHeading = true, moreHref }: { withHeading?: boolean; moreHref?: string }) {
  const t = await getTranslations();
  return (
    <>
      {/* Yellow "play has a purpose" block (Figma section 02). */}
      <Section id="learning" tone="yellow" labelledBy={withHeading ? "learning-title" : undefined}>
        <Flower className="absolute end-6 top-6 size-16 opacity-90 md:end-16 md:top-12 md:size-24" />
        {withHeading && (
          <>
            <Eyebrow index={3}>{t("learning.eyebrow")}</Eyebrow>
            <DisplayHeading id="learning-title" className="max-w-4xl">
              {t("learning.title")}
            </DisplayHeading>
          </>
        )}

        <div className={`grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center ${withHeading ? "mt-12" : ""}`}>
          <figure className="relative">
            <ShapedPhoto photo="learningAlphabet" shape="leaf" aspect="aspect-[4/3]" sizes="(min-width: 1024px) 55vw, 95vw" />
            <Sticker tone="white" className="-bottom-5 start-6">{t("home.learningSticker")}</Sticker>
          </figure>
          <div>
            <h3 className="text-2xl font-extrabold">{t("learning.subjectsTitle")}</h3>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {subjects.map((s) => (
                <li key={s} className="rounded-full bg-offwhite px-5 py-2.5 text-lg font-semibold">
                  {t(`learning.subjects.${s}`)}
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-[var(--radius-card)] bg-offwhite/60 p-6">
              <p className="font-bold">{t("learning.curriculumNote")}</p>
              <p className="mt-1">{t("learning.curriculum")}</p>
              <p className="mt-2">{t("learning.curriculumSource")}</p>
              <p className="mt-3 font-bold">{t("learning.curriculumTagline")}</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Activities with photo moments. */}
      <Section labelledBy="activities-title">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <DisplayHeading id="activities-title">{t("home.activitiesTitle")}</DisplayHeading>
          <p className="text-lg">{t("home.activitiesLead")}</p>
        </div>

        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {moments.map((m, i) => (
            <li key={m.key} className={m.offset}>
              <ShapedPhoto photo={m.photo} shape={m.shape} aspect="aspect-[4/5]" sizes="(min-width: 768px) 30vw, 90vw" />
              <p className="mt-5 text-sm font-bold text-charcoal/70">{String(i + 1).padStart(2, "0")} /</p>
              <h3 className="mt-1 text-xl font-extrabold">{t(`learning.activities.${m.key}.title`)}</h3>
              <p className="mt-1 text-charcoal/85">{t(`learning.activities.${m.key}.body`)}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-16 text-2xl font-extrabold">{t("learning.activitiesTitle")}</h3>
        <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map(({ key, Icon }) => (
            <li key={key} className="flex gap-4">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-cream">
                <Icon aria-hidden className="size-5" />
              </span>
              <div>
                <p className="text-lg font-bold">{t(`learning.activities.${key}.title`)}</p>
                <p className="text-charcoal/85">{t(`learning.activities.${key}.body`)}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 font-medium text-charcoal/85">{t("learning.cornersNote")}</p>
        {moreHref && <MoreLink href={moreHref}>{t("common.readMore")}</MoreLink>}
      </Section>
    </>
  );
}
