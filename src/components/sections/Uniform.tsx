import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Backdrop, Flower, Sticker } from "../Shapes";
import { DisplayHeading, Eyebrow, Section } from "../ui";
import { asset } from "@/lib/asset";

/** Uniform images come from the brand identity designs (Dumbo Guideline.pdf). */
const sets = [
  { key: "summer", src: asset("/brand/uniform/summer-set.jpg"), w: 1730, h: 909 },
  { key: "winter", src: asset("/brand/uniform/winter-set.jpg"), w: 1774, h: 887 },
  { key: "vest", src: asset("/brand/uniform/vest.jpg"), w: 1536, h: 1024 },
] as const;

export async function Uniform() {
  const t = await getTranslations("uniform");
  return (
    <Section id="uniform" tone="mint" labelledBy="uniform-title">
      {/* Brand pattern as a soft band behind the section. */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-24 bg-[length:420px] opacity-35" style={{ backgroundImage: `url(${asset("/brand/pattern.jpg")})` }} />
      <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="relative mx-auto w-full max-w-md">
          <Backdrop className="-inset-5 bg-yellow" />
          <Flower className="absolute -top-4 -end-4 z-10 size-16" color="text-pink" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[46%_54%_42%_58%/55%_45%_55%_45%]">
            <Image
              src={asset("/brand/uniform/kids-playground.jpg")}
              alt={t("title")}
              fill
              sizes="(min-width: 1024px) 420px, 85vw"
              className="object-cover"
            />
          </div>
          <Sticker tone="white" className="-bottom-4 start-2">{t("eyebrow")}</Sticker>
        </div>

        <div>
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <DisplayHeading id="uniform-title">{t("title")}</DisplayHeading>
          <p className="mt-5 text-lg md:text-xl">{t("lead")}</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {sets.map((s) => (
              <li key={s.key} className="overflow-hidden rounded-[var(--radius-card)] bg-white">
                <div className="relative aspect-[4/3] bg-cream">
                  <Image src={s.src} alt={t(`items.${s.key}.title`)} fill sizes="(min-width: 640px) 200px, 90vw" className="object-contain p-2" />
                </div>
                <div className="p-4">
                  <h3 className="font-bold">{t(`items.${s.key}.title`)}</h3>
                  <p className="text-sm">{t(`items.${s.key}.body`)}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-charcoal/80">{t("note")}</p>
        </div>
      </div>
    </Section>
  );
}
