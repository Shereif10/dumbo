import { getTranslations } from "next-intl/server";
import { Counter, WordsMarquee } from "../fx/Motion";

/**
 * Counted facts (all confirmed by the brief) + a scroll-reactive marquee of
 * subjects and activities. Both use React Bits components.
 */
const stats = [
  { key: "stages", value: 3 }, // Baby, Toddler, Preschool
  { key: "languages", value: 4 }, // English, Arabic, French, German
  { key: "rooms", value: 8 }, // facilities listed in the brief
  { key: "sessions", value: 2 }, // morning 7–3, evening 4–9
] as const;

export async function Highlights() {
  const t = await getTranslations();
  const words = [
    t("learning.subjects.montessori"),
    t("learning.subjects.english"),
    t("learning.subjects.arabic"),
    t("learning.subjects.french"),
    t("learning.subjects.german"),
    t("learning.subjects.quran"),
    t("learning.activities.art.title"),
    t("learning.activities.story.title"),
    t("learning.activities.movement.title"),
  ];

  return (
    <section aria-label={t("why.eyebrow")} className="overflow-hidden bg-yellow py-12 md:py-16">
      <dl className="container-site grid grid-cols-2 gap-6 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.key} className="text-center">
            <dt className="sr-only">{t(`home.stats.${s.key}`)}</dt>
            <dd>
              <Counter to={s.value} className="font-display text-5xl font-extrabold md:text-6xl" />
              <p className="mt-1 font-semibold">{t(`home.stats.${s.key}`)}</p>
            </dd>
          </div>
        ))}
      </dl>
      <div dir="ltr" className="mt-10 border-y-2 border-charcoal/15 py-4" aria-hidden>
        <WordsMarquee words={words} />
      </div>
    </section>
  );
}
