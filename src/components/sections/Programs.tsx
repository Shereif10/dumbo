import { getTranslations } from "next-intl/server";
import { Baby, Footprints, GraduationCap, Puzzle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { PhotoKey } from "@/config/photos";
import { ShapedPhoto, Sticker } from "../Shapes";
import { DisplayHeading, Eyebrow, MoreLink, Section } from "../ui";

export const programs = [
  { key: "baby", Icon: Baby, tone: "bg-pink", photo: "programBaby" as PhotoKey },
  { key: "toddler", Icon: Footprints, tone: "bg-yellow", photo: "programToddler" as PhotoKey },
  { key: "nursery", Icon: Puzzle, tone: "bg-blue", photo: "discoverWooden" as PhotoKey },
  { key: "preschool", Icon: GraduationCap, tone: "bg-mint", photo: "programPreschool" as PhotoKey },
] as const;

export type ProgramKey = (typeof programs)[number]["key"];

/** Numbered program rows + arch photo with sticker (Figma section 03). */
export async function Programs({ withHeading = true, moreHref }: { withHeading?: boolean; moreHref?: string }) {
  const t = await getTranslations();
  return (
    <Section id="programs" tone="cream" labelledBy={withHeading ? "programs-title" : undefined}>
      {withHeading && (
        <div className="mb-12 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <Eyebrow index={2}>{t("programs.eyebrow")}</Eyebrow>
            <DisplayHeading id="programs-title">{t("programs.title")}</DisplayHeading>
          </div>
          <p className="text-lg">{t("programs.lead")}</p>
        </div>
      )}

      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <ol className="border-t border-charcoal/20">
          {programs.map(({ key, Icon }, i) => (
            <li key={key} className="group relative border-b border-charcoal/20 py-7">
              <div className="grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-4 md:grid-cols-[3rem_14rem_1fr_auto]">
                <span className="pt-2 text-sm font-bold text-charcoal/70">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  {/* English name only when it differs from the title (Arabic pages). */}
                  {t(`programs.items.${key}.name`) !== t(`programs.items.${key}.title`) && (
                    <p lang="en" className="text-sm font-semibold text-charcoal/70">{t(`programs.items.${key}.name`)}</p>
                  )}
                  <h3 className="text-2xl font-extrabold md:text-3xl">
                    {/* Stretched link: the whole row is clickable. */}
                    <Link href={`/programs/${key}`} className="after:absolute after:inset-0">
                      {t(`programs.items.${key}.title`)}
                    </Link>
                  </h3>
                </div>
                <div className="col-span-3 col-start-2 mt-3 md:col-span-1 md:col-start-auto md:mt-1">
                  <p>{t(`programs.items.${key}.body`)}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-semibold">{t("programs.ageLabel")}:</span>
                    <span>{t(`programs.ages.${key}`)}</span>
                  </div>
                </div>
                <span className="col-start-3 row-start-1 inline-flex size-11 items-center justify-center rounded-full bg-white transition-colors group-hover:bg-charcoal group-hover:text-white md:col-start-4">
                  <Icon aria-hidden className="size-5" />
                </span>
              </div>
            </li>
          ))}
        </ol>

        <figure className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <ShapedPhoto photo="programToddler" shape="arch" aspect="aspect-[3/4]" sizes="(min-width: 1024px) 30vw, 80vw" />
          <Sticker className="-bottom-5 end-2">{t("home.programsSticker")}</Sticker>
        </figure>
      </div>

      {moreHref && <MoreLink href={moreHref}>{t("common.readMore")}</MoreLink>}
    </Section>
  );
}
