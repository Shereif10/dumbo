import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import { photos, type PhotoKey } from "@/config/photos";
import { PageHero, Section } from "@/components/ui";
import { Draft } from "@/components/Draft";
import { asset } from "@/lib/asset";

export async function generateMetadata(props: PageProps<"/[locale]/gallery">): Promise<Metadata> {
  const { locale } = await props.params;
  return pageMetadata(locale, "/gallery", "draft.gallery.title", "draft.gallery.lead");
}

/** Mix of illustrative photos and brand uniform images until the real shoot. */
const items: ({ photo: PhotoKey } | { src: string; w: number; h: number; altKey: string })[] = [
  { photo: "activityArt" },
  { src: asset("/brand/uniform/kids-table.jpg"), w: 1122, h: 1402, altKey: "uniform.title" },
  { photo: "activityStory" },
  { photo: "programBaby" },
  { src: asset("/brand/uniform/kids-vest.jpg"), w: 1536, h: 1024, altKey: "uniform.items.vest.title" },
  { photo: "learningMontessori" },
  { photo: "activityClay" },
  { src: asset("/brand/uniform/boy-running.jpg"), w: 1122, h: 1402, altKey: "uniform.items.winter.title" },
  { photo: "programToddler" },
  { photo: "learningAlphabet" },
  { src: asset("/brand/uniform/girl-reading.jpg"), w: 1122, h: 1402, altKey: "uniform.items.summer.title" },
  { photo: "firstDaysBackpack" },
];

const shapes = [
  "rounded-[var(--radius-media)]",
  "rounded-t-[999px] rounded-b-[var(--radius-card)]",
  "rounded-ss-[120px] rounded-ee-[120px] rounded-se-[24px] rounded-es-[24px]",
  "rounded-[46%_54%_42%_58%/55%_45%_55%_45%]",
];

export default async function GalleryPage() {
  const t = await getTranslations();
  return (
    <>
      <PageHero title={t("draft.gallery.title")} lead={t("draft.gallery.lead")} tone="yellow">
        <p className="mt-4 flex flex-wrap items-center gap-2 font-semibold">
          <Draft />
          {t("home.photoNote")}
        </p>
      </PageHero>
      <Section>
        <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {items.map((item, i) => {
            const src = "photo" in item ? photos[item.photo].src : item.src;
            const w = "photo" in item ? photos[item.photo].width : item.w;
            const h = "photo" in item ? photos[item.photo].height : item.h;
            const alt = "photo" in item ? t(`photos.${item.photo}`) : t(item.altKey);
            return (
              <li key={src} className="mb-5 break-inside-avoid">
                <Image
                  src={src}
                  alt={alt}
                  width={w}
                  height={h}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className={`h-auto w-full object-cover ${shapes[i % shapes.length]}`}
                />
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
