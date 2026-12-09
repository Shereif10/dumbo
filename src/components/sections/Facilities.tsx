import { getTranslations } from "next-intl/server";
import type { PhotoKey } from "@/config/photos";
import { type FrameShape, ShapedPhoto } from "../Shapes";
import { DisplayHeading, Eyebrow, MoreLink, Section } from "../ui";

const rooms: { key: string; photo: PhotoKey }[] = [
  { key: "babyRoom", photo: "facilityBaby" },
  { key: "montessoriRoom", photo: "facilityMontessori" },
  { key: "playArea", photo: "facilityPlay" },
  { key: "artHall", photo: "facilityArt" },
  { key: "dining", photo: "facilityDining" },
  { key: "clinic", photo: "facilityClinic" },
  { key: "bathrooms", photo: "facilityBathrooms" },
  { key: "reception", photo: "facilityReception" },
];

// The same organic frames used across the site.
const frames: FrameShape[] = ["arch", "leaf", "blob", "soft"];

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
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
        {rooms.map(({ key, photo }, i) => (
          <li key={key}>
            <ShapedPhoto
              photo={photo}
              shape={frames[i % frames.length]}
              aspect="aspect-[5/4]"
              sizes="(min-width: 768px) 25vw, 50vw"
            />
            <p className="mt-3 text-lg font-bold">{t(`facilities.items.${key}`)}</p>
          </li>
        ))}
      </ul>
      {moreHref && <MoreLink href={moreHref}>{t("common.readMore")}</MoreLink>}
    </Section>
  );
}
