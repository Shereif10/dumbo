import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Section, buttonClass } from "@/components/ui";

export default async function NotFound() {
  const t = await getTranslations("pages.notFound");
  return (
    <Section>
      <div className="mx-auto max-w-xl py-10 text-center">
        <p className="font-display text-7xl font-extrabold text-blue">404</p>
        <h1 className="mt-4 text-3xl font-extrabold">{t("title")}</h1>
        <p className="mt-3 text-lg">{t("body")}</p>
        <Link href="/" className={buttonClass("primary", "mt-8")}>
          {t("home")}
        </Link>
      </div>
    </Section>
  );
}
