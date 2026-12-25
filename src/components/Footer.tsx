import Image from "next/image";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { ArrowLeft, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { site, telHref, whatsappHref } from "@/config/site";
import { bookHref } from "./nav";
import { Flower } from "./Shapes";
import { buttonClass } from "./ui";
import { asset } from "@/lib/asset";

const discover = ["about", "programs", "learning", "facilities", "safety", "services", "gallery"] as const;
const parents = [
  { key: "admissions", href: "/admissions" },
  { key: "contact", href: "/contact" },
] as const;

/** Simple brand marks (lucide has no brand icons). */
function InstagramIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="currentColor">
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="currentColor">
      <path d="M16.6 3c.3 2.3 1.7 3.8 4 4v3.1c-1.4 0-2.8-.4-4-1.2v6.2c0 3.4-2.7 5.5-5.6 5.5C8.1 20.6 6 18.4 6 15.7c0-3.1 2.7-5.3 5.9-4.8v3.1c-1.5-.5-2.8.5-2.8 1.8 0 1 .8 1.9 1.9 1.9 1.2 0 2-.8 2-2.2V3h3.6z" />
    </svg>
  );
}

/** Social button; stays a plain (non-link) icon until the real URL is provided. */
function SocialLink({ href, label, children }: { href: string | null; label: string; children: ReactNode }) {
  const cls = "inline-flex size-11 items-center justify-center rounded-full bg-white/10 transition-colors";
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={`${cls} hover:bg-yellow hover:text-charcoal`}>
      {children}
    </a>
  ) : (
    <span role="img" aria-label={label} className={cls}>
      {children}
    </span>
  );
}

function ContactRow({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-yellow">
        {icon}
      </span>
      <div className="min-w-0">{children}</div>
    </li>
  );
}

export async function Footer() {
  const t = await getTranslations();
  const year = new Date().getFullYear();
  const wa = whatsappHref();
  const linkClass = "text-white/85 transition-colors hover:text-yellow";
  const heading = "mb-5 text-sm font-bold text-yellow uppercase ltr:tracking-wider";

  return (
    <footer className="relative z-10 -mt-10 overflow-hidden rounded-t-[40px] bg-charcoal text-white md:-mt-16 md:rounded-t-[64px]">
      {/* Brand pattern strip along the top edge. */}
      <div aria-hidden className="h-3 bg-[length:360px] opacity-80" style={{ backgroundImage: `url(${asset("/brand/pattern.jpg")})` }} />

      <div className="container-site">
        {/* 1. Booking strip */}
        <div className="relative mt-10 flex flex-col gap-6 overflow-hidden rounded-[32px] bg-yellow p-7 text-charcoal md:mt-14 md:flex-row md:items-center md:justify-between md:p-9">
          <Flower className="absolute -bottom-8 -end-6 size-28 opacity-90" color="text-coral" />
          <div className="relative">
            <p className="font-display text-2xl font-extrabold md:text-3xl">{t("footer.ctaTitle")}</p>
            <p className="mt-1 text-lg">{t("footer.ctaBody")}</p>
          </div>
          <div className="relative flex flex-wrap gap-3">
            <Link href={bookHref} className={buttonClass("primary")}>
              {t("common.bookVisit")}
              <ArrowLeft aria-hidden className="size-5 ltr:rotate-180" />
            </Link>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp")}>
                <MessageCircle aria-hidden className="size-5" />
                {t("common.whatsapp")}
              </a>
            )}
          </div>
        </div>

        {/* 2. Main columns */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_0.8fr_1.4fr] lg:gap-10 md:py-16">
          {/* Brand */}
          <div>
            <Image src={asset("/brand/dumbo-wordmark-white.svg")} width={228} height={121} alt="DUMBO" className="h-16 w-auto" />
            <p className="mt-5 max-w-xs text-lg leading-relaxed text-white/90">{t("footer.tagline")}</p>
            <p className={`${heading} mt-8 mb-3`}>{t("footer.followUs")}</p>
            <div className="flex items-center gap-2">
              {/* Only networks with a real URL are shown. */}
              {site.instagram && (
                <SocialLink href={site.instagram} label="Instagram">
                  <InstagramIcon />
                </SocialLink>
              )}
              {site.tiktok && (
                <SocialLink href={site.tiktok} label="TikTok">
                  <TikTokIcon />
                </SocialLink>
              )}
              {site.facebook && (
                <SocialLink href={site.facebook} label="Facebook">
                  <FacebookIcon />
                </SocialLink>
              )}
            </div>
          </div>

          {/* Discover (two short columns) */}
          <nav aria-label={t("footer.groupDiscover")}>
            <h2 className={heading}>{t("footer.groupDiscover")}</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {discover.map((key) => (
                <li key={key}>
                  <Link href={`/${key}`} className={linkClass}>
                    {t(`nav.${key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Parents */}
          <nav aria-label={t("footer.groupParents")}>
            <h2 className={heading}>{t("footer.groupParents")}</h2>
            <ul className="space-y-3">
              {parents.map((p) => (
                <li key={p.key}>
                  <Link href={p.href} className={linkClass}>
                    {t(`nav.${p.key}`)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={bookHref} className={linkClass}>
                  {t("common.bookVisit")}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className={linkClass}>
                  {t("footer.privacy")}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className={heading}>{t("footer.contactLabel")}</h2>
            <ul className="space-y-4 text-white/85">
              <ContactRow icon={<MapPin aria-hidden className="size-4" />}>
                {site.mapsUrl ? (
                  <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-yellow">
                    {t("footer.address")}
                  </a>
                ) : (
                  <p>{t("footer.address")}</p>
                )}
              </ContactRow>
              <ContactRow icon={<Clock aria-hidden className="size-4" />}>
                <p>{t("hero.morning")}</p>
                <p>{t("hero.eveningHours")}</p>
                <p>{t("hero.days")}</p>
              </ContactRow>
              <ContactRow icon={<Phone aria-hidden className="size-4" />}>
                {site.phones.map((p) => (
                  <p key={p.key}>
                    <a dir="ltr" href={telHref(p.number)} className="inline-block text-start hover:text-yellow">
                      {p.number}
                    </a>
                  </p>
                ))}
              </ContactRow>
              <ContactRow icon={<Mail aria-hidden className="size-4" />}>
                <p dir="ltr" className="truncate text-start">{site.email}</p>
              </ContactRow>
            </ul>
          </div>
        </div>
      </div>

      {/* 3. Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {t("footer.rights")}
          </p>
          <p className="max-w-2xl text-xs leading-relaxed md:text-end">
            {t("home.photoNote")}
          </p>
        </div>
      </div>
    </footer>
  );
}
