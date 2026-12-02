"use client";

import { useLocale, useTranslations } from "next-intl";
import { Languages } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";

export function LanguageSwitch({ className = "" }: { className?: string }) {
  const t = useTranslations("common");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const next = locale === "ar" ? "en" : "ar";

  return (
    <button
      type="button"
      lang={next}
      aria-label={t("switchLanguageLabel")}
      onClick={() => router.replace(pathname, { locale: next })}
      className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-semibold whitespace-nowrap text-charcoal hover:bg-charcoal/5 ${className}`}
    >
      <Languages aria-hidden className="size-4" />
      {t("switchLanguage")}
    </button>
  );
}
