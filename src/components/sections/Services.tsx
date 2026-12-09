import { getTranslations } from "next-intl/server";
import { Bus, CalendarDays } from "lucide-react";
import { DisplayHeading, Eyebrow, MoreLink, Section } from "../ui";

const services = [
  { key: "transport", Icon: Bus, tone: "bg-yellow" },
  { key: "saturday", Icon: CalendarDays, tone: "bg-pink" },
] as const;

export async function Services({ withHeading = true, moreHref }: { withHeading?: boolean; moreHref?: string }) {
  const t = await getTranslations();
  return (
    <Section id="services" labelledBy={withHeading ? "services-title" : undefined}>
      {withHeading && (
        <>
          <Eyebrow index={6}>{t("services.eyebrow")}</Eyebrow>
          <DisplayHeading id="services-title" className="mb-10">{t("services.title")}</DisplayHeading>
        </>
      )}
      <ul className="grid gap-5 md:grid-cols-2 lg:max-w-4xl">
        {services.map(({ key, Icon, tone }) => (
          <li key={key} className="flex flex-col rounded-[var(--radius-card)] bg-white p-7 ring-1 ring-charcoal/5">
            <span className={`inline-flex size-14 items-center justify-center rounded-2xl ${tone}`}>
              <Icon aria-hidden className="size-7" />
            </span>
            <h3 className="mt-5 text-xl font-bold">{t(`services.items.${key}.title`)}</h3>
            <p className="mt-2 flex-1 text-charcoal/85">{t(`services.items.${key}.body`)}</p>
          </li>
        ))}
      </ul>
      {moreHref && <MoreLink href={moreHref}>{t("common.readMore")}</MoreLink>}
    </Section>
  );
}
