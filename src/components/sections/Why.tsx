import { getTranslations } from "next-intl/server";
import { ShapedPhoto } from "../Shapes";
import { DisplayHeading, Eyebrow, Section } from "../ui";

const items = ["montessori", "languages", "safety", "health", "transport", "saturday"] as const;

/** "01 / The DUMBO way": arch photo + numbered differentiators (Figma section 01). */
export async function Why() {
  const t = await getTranslations();
  return (
    <Section id="why" labelledBy="why-title">
      <Eyebrow index={1}>{t("why.eyebrow")}</Eyebrow>
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <figure>
          <ShapedPhoto photo="discoverWooden" shape="arch" aspect="aspect-[4/5]" />
          <figcaption className="mt-4 ps-4 text-sm font-medium text-charcoal/80">{t("home.whyCaption")}</figcaption>
        </figure>
        <div>
          <DisplayHeading id="why-title">{t("why.title")}</DisplayHeading>
          <p className="mt-5 max-w-xl text-lg md:text-xl">{t("home.whyIntro")}</p>
          <ol className="mt-8 border-t border-charcoal/15">
            {items.map((key, i) => (
              <li key={key} className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-charcoal/15 py-5">
                <span className="pt-1 text-sm font-bold text-charcoal/70">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl font-extrabold">{t(`why.items.${key}.title`)}</h3>
                  <p className="mt-1 text-charcoal/85">{t(`why.items.${key}.body`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
