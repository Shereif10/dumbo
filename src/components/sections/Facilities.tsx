import { getTranslations } from "next-intl/server";
import { Armchair, Baby, Bath, Blocks, Dumbbell, Palette, Stethoscope, Utensils } from "lucide-react";
import { Draft } from "../Draft";
import { DisplayHeading, Eyebrow, MoreLink, Section } from "../ui";

const rooms = [
  { key: "babyRoom", Icon: Baby },
  { key: "montessoriRoom", Icon: Blocks },
  { key: "playArea", Icon: Dumbbell },
  { key: "artHall", Icon: Palette },
  { key: "dining", Icon: Utensils },
  { key: "clinic", Icon: Stethoscope },
  { key: "bathrooms", Icon: Bath },
  { key: "reception", Icon: Armchair },
] as const;

const tints = ["bg-pink", "bg-yellow", "bg-mint", "bg-offwhite"];
// Same organic frames as the photos, so real photos can drop straight in after the shoot.
const frames = [
  "rounded-t-[999px] rounded-b-[24px]",
  "rounded-ss-[80px] rounded-ee-[80px] rounded-se-[20px] rounded-es-[20px]",
  "rounded-[46%_54%_42%_58%/55%_45%_55%_45%]",
  "rounded-[24px]",
];

export async function Facilities({ withHeading = true, moreHref }: { withHeading?: boolean; moreHref?: string }) {
  const t = await getTranslations();
  return (
    <Section id="facilities" tone="blue" labelledBy={withHeading ? "facilities-title" : undefined}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        {withHeading && (
          <div>
            <Eyebrow index={4}>{t("facilities.eyebrow")}</Eyebrow>
            <DisplayHeading id="facilities-title">{t("facilities.title")}</DisplayHeading>
          </div>
        )}
        <p className="flex items-center gap-2 text-sm font-semibold">
          <Draft />
          {t("facilities.photosPending")}
        </p>
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
        {rooms.map(({ key, Icon }, i) => (
          <li key={key}>
            {/* Illustration slot — replaced by a real photo after the shoot. */}
            <div
              className={`flex aspect-[5/4] items-center justify-center ${frames[i % frames.length]} ${tints[i % tints.length]}`}
            >
              <Icon aria-hidden className="size-12 text-charcoal/70 md:size-14" strokeWidth={1.5} />
            </div>
            <p className="mt-3 text-lg font-bold">{t(`facilities.items.${key}`)}</p>
            <p className="mt-1 text-sm">{t(`draft.rooms.${key}`)}</p>
          </li>
        ))}
      </ul>
      {moreHref && <MoreLink href={moreHref}>{t("common.readMore")}</MoreLink>}
    </Section>
  );
}
