"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { Menu, MessageCircle, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { whatsappHref } from "@/config/site";
import { Logo } from "./Logo";
import { LanguageSwitch } from "./LanguageSwitch";
import { buttonClass } from "./ui";
import { bookHref, headerNavKeys, navItems } from "./nav";

export function Header() {
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  const wa = whatsappHref();
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const headerItems = navItems.filter((i) =>
    (headerNavKeys as readonly string[]).includes(i.key),
  );

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/5 bg-offwhite/90 backdrop-blur">
      <div className="container-site flex h-18 items-center gap-4 md:h-20">
        <Link href="/" aria-label="DUMBO" className="shrink-0">
          <Logo priority className="h-[34px] w-auto md:h-[44px]" />
        </Link>

        <nav aria-label={t("common.menu")} className="ms-4 hidden min-w-0 xl:block">
          <ul className="flex items-center gap-0.5">
            {headerItems.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                  className="block rounded-full px-3 py-2 text-[0.95rem] font-medium whitespace-nowrap text-charcoal hover:bg-charcoal/5 aria-[current=page]:bg-charcoal/10"
                >
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-auto flex shrink-0 items-center gap-1 md:gap-2">
          <LanguageSwitch />
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener"
              aria-label={t("common.whatsapp")}
              title={t("common.whatsapp")}
              className="hidden min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold whitespace-nowrap hover:bg-charcoal/5 md:inline-flex"
            >
              <MessageCircle aria-hidden className="size-5 2xl:size-4" />
              {/* Label only on very wide screens; icon-only keeps the bar from crowding. */}
              <span className="hidden 2xl:inline">{t("common.whatsapp")}</span>
            </a>
          )}
          {/* Mobile uses the bottom action bar instead. */}
          <div className="hidden md:block">
            <Link href={bookHref} className={buttonClass("primary", "whitespace-nowrap")}>
              {t("common.bookVisit")}
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-charcoal/5 xl:hidden"
          >
            <Menu aria-hidden className="size-6" />
            <span className="sr-only">{t("common.menu")}</span>
          </button>
        </div>
      </div>

      {/* Portal to <body>: the header's backdrop-blur makes it the containing
          block for fixed children, which squeezed the menu into the header. */}
      {open && createPortal(
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t("common.menu")}
          className="fixed inset-0 z-[60] flex flex-col bg-offwhite xl:hidden"
        >
          <div className="container-site flex h-18 items-center justify-between">
            <Logo className="h-[34px] w-auto" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              autoFocus
              className="inline-flex size-11 items-center justify-center rounded-full hover:bg-charcoal/5"
            >
              <X aria-hidden className="size-6" />
              <span className="sr-only">{t("common.close")}</span>
            </button>
          </div>
          <nav className="container-site flex-1 overflow-y-auto pb-8">
            <ul className="divide-y divide-charcoal/10">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-4 text-xl font-semibold"
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={bookHref}
              onClick={() => setOpen(false)}
              className={buttonClass("primary", "mt-6 w-full")}
            >
              {t("common.bookVisit")}
            </Link>
          </nav>
        </div>,
        document.body,
      )}
    </header>
  );
}
