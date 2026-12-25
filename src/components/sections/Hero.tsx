import { getTranslations } from "next-intl/server";
import { ArrowLeft, Clock, MapPin, MessageCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { whatsappHref } from "@/config/site";
import { bookHref } from "../nav";
import { Backdrop, Flower, ShapedPhoto, Sticker } from "../Shapes";
import { MagneticButton, RevealText, SpinBadge } from "../fx/Motion";
import { buttonClass } from "../ui";

export async function Hero() {
  const t = await getTranslations();
  const wa = whatsappHref();

  return (
    <section className="relative overflow-hidden bg-mint">
      <div className="container-site relative pt-12 pb-8 md:pt-16">
        <p className="text-sm font-semibold uppercase ltr:tracking-wider">{t("hero.eyebrow")}</p>

        <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h1 className="font-display text-[2.75rem] leading-[1.05] font-extrabold text-balance md:text-[4.75rem]">
              {t("hero.titleLine1")}
              <br />
              <span className="relative inline-block">
                {t("hero.titleLine2")}
                <svg
                  aria-hidden
                  viewBox="0 0 300 16"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 start-0 h-3 w-full text-yellow"
                >
                  <path d="M2 10 C 80 2, 200 2, 298 9" stroke="currentColor" strokeWidth="7" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <RevealText text={t("hero.lead")} className="mt-7 max-w-xl text-lg md:text-xl" />

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <MagneticButton>
                <Link href={bookHref} className={buttonClass("primary")}>
                  {t("common.bookVisit")}
                  <ArrowLeft aria-hidden className="size-5 ltr:rotate-180" />
                </Link>
              </MagneticButton>
              {wa ? (
                <a href={wa} target="_blank" rel="noopener" className={buttonClass("whatsapp")}>
                  <MessageCircle aria-hidden className="size-5" />
                  {t("common.whatsapp")}
                </a>
              ) : (
                <Link href="/about" className="inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline">
                  {t("nav.about")}
                  <ArrowLeft aria-hidden className="size-4 ltr:rotate-180" />
                </Link>
              )}
            </div>
          </div>

          {/* Photo with sunshine backdrop, flower and sticker — after the Figma hero. */}
          <div className="relative mx-auto w-full max-w-[30rem] lg:me-0">
            <Backdrop className="-inset-5 bg-yellow md:-inset-7" />
            <div className="absolute -top-12 -start-12 z-10 hidden sm:block">
              {/* React Bits CircularText around the brand flower, like the round badge. */}
              <SpinBadge text={t("home.badge")} size={150}>
                <Flower className="size-16" />
              </SpinBadge>
            </div>
            <Flower className="absolute -top-6 -start-6 z-10 size-20 sm:hidden" />
            <ShapedPhoto photo="heroBlocks" shape="blob" priority className="relative" sizes="(min-width: 1024px) 480px, 90vw" />
            <Sticker className="-bottom-4 end-0 md:-end-4">{t("home.heroSticker")}</Sticker>
          </div>
        </div>

        {/* Bottom rule with practical info, like the Figma hero's tagline strip. */}
        <dl className="mt-16 flex flex-col gap-3 border-t border-charcoal/20 pt-5 text-sm font-semibold sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2">
            <Clock aria-hidden className="size-4" />
            <dt className="sr-only">{t("hero.hoursLabel")}</dt>
            <dd>
              {t("hero.days")} · {t("hero.morning")} · {t("hero.eveningHours")}
            </dd>
          </div>
          <div className="flex items-center gap-2">
            <MapPin aria-hidden className="size-4" />
            <dt className="sr-only">{t("hero.locationLabel")}</dt>
            <dd>{t("hero.location")}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
