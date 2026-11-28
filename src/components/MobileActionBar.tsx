import { getTranslations } from "next-intl/server";
import { CalendarHeart, MessageCircle, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { phoneHref, whatsappHref } from "@/config/site";
import { bookHref } from "./nav";

/** Sticky bottom bar on small screens: call · WhatsApp · book. */
export async function MobileActionBar() {
  const t = await getTranslations("common");
  const tel = phoneHref();
  const wa = whatsappHref();
  const item =
    "flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-xs font-semibold";

  return (
    <nav
      aria-label={t("bookVisit")}
      className="fixed inset-x-0 bottom-0 z-40 flex h-[72px] border-t border-charcoal/10 bg-white md:hidden"
    >
      {tel ? (
        <a href={tel} className={item}>
          <Phone aria-hidden className="size-5" />
          {t("call")}
        </a>
      ) : (
        <span className={`${item} text-charcoal/40`} aria-disabled="true">
          <Phone aria-hidden className="size-5" />
          {t("call")}
        </span>
      )}
      {wa ? (
        <a href={wa} target="_blank" rel="noopener" className={item}>
          <MessageCircle aria-hidden className="size-5" />
          {t("whatsapp")}
        </a>
      ) : (
        <span className={`${item} text-charcoal/40`} aria-disabled="true">
          <MessageCircle aria-hidden className="size-5" />
          {t("whatsapp")}
        </span>
      )}
      <Link
        href={bookHref}
        className={`${item} m-2 rounded-full bg-charcoal text-white`}
      >
        <CalendarHeart aria-hidden className="size-5" />
        {t("bookVisit")}
      </Link>
    </nav>
  );
}
