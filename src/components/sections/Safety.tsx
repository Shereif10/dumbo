import { getTranslations } from "next-intl/server";
import { Check } from "lucide-react";
import { Flower } from "../Shapes";
import { DisplayHeading, Eyebrow, MoreLink, Section } from "../ui";

const groups = ["security", "health", "daily", "environment"] as const;

/** Heading + mint reassurance shape on one side, numbered list on the other (Figma section 06). */
export async function Safety({ withHeading = true, moreHref }: { withHeading?: boolean; moreHref?: string }) {
  const t = await getTranslations("safety");
  const tc = await getTranslations("common");
  return (
    <Section id="safety" tone="cream" labelledBy={withHeading ? "safety-title" : undefined}>
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          {withHeading && (
            <>
              <Eyebrow index={5}>{t("eyebrow")}</Eyebrow>
              <DisplayHeading id="safety-title">{t("title")}</DisplayHeading>
            </>
          )}
          <div className="relative mt-10 rounded-[56px_56px_56px_12px] bg-mint p-8 md:p-10 rtl:rounded-[56px_56px_12px_56px]">
            <Flower className="absolute -top-6 -end-4 size-14" color="text-pink" />
            <p className="text-xl leading-snug font-extrabold md:text-2xl">{t("message")}</p>
          </div>
          {moreHref && <MoreLink href={moreHref}>{tc("readMore")}</MoreLink>}
        </div>

        <ol className="border-t border-charcoal/20">
          {groups.map((key, i) => (
            <li key={key} className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-charcoal/20 py-6">
              <span className="pt-1 text-sm font-bold text-charcoal/70">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-xl font-extrabold">{t(`groups.${key}.title`)}</h3>
                <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                  {(t.raw(`groups.${key}.items`) as string[]).map((item) => (
                    <li key={item} className="flex gap-2">
                      <Check aria-hidden className="mt-1.5 size-4 shrink-0 text-ink-blue" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
