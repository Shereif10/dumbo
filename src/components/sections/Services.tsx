import { getTranslations } from "next-intl/server";
import { Bus, MoonStar, Sunset } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { DisplayHeading, Eyebrow, MoreLink, Section } from "../ui";
import { Draft } from "../Draft";

const services = [
  { key: "transport", Icon: Bus, tone: "bg-yellow", details: false },
  { key: "evening", Icon: Sunset, tone: "bg-pink", details: false },
  { key: "overnight", Icon: MoonStar, tone: "bg-blue/30", details: true },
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
      <ul className="grid gap-5 md:grid-cols-3">
        {services.map(({ key, Icon, tone, details }) => (
          <li key={key} className="flex flex-col rounded-[var(--radius-card)] bg-white p-7 ring-1 ring-charcoal/5">
            <span className={`inline-flex size-14 items-center justify-center rounded-2xl ${tone}`}>
              <Icon aria-hidden className="size-7" />
            </span>
            <h3 className="mt-5 text-xl font-bold">{t(`services.items.${key}.title`)}</h3>
            <p className="mt-2 flex-1 text-charcoal/85">{t(`services.items.${key}.body`)}</p>
            {details && (
              <p className="mt-4 flex flex-col items-start gap-2 text-sm">
                <Draft />
                <span>{t("draft.overnight")}</span>
              </p>
            )}
            {details && (
              <Link href="/contact" className="mt-5 font-semibold text-ink-blue underline underline-offset-4">
                {t("common.contactForDetails")}
              </Link>
            )}
          </li>
        ))}
      </ul>
      {moreHref && <MoreLink href={moreHref}>{t("common.readMore")}</MoreLink>}
    </Section>
  );
}
