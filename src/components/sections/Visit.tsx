import { getTranslations } from "next-intl/server";
import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/config/site";
import { BookingForm } from "../BookingForm";
import { Eyebrow, Heading, Section, buttonClass } from "../ui";

export async function Visit() {
  const t = await getTranslations();
  const steps = t.raw("visit.steps") as string[];
  const wa = whatsappHref();

  return (
    <Section id="visit" tone="yellow" labelledBy="visit-title">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Eyebrow>{t("visit.eyebrow")}</Eyebrow>
          <Heading id="visit-title" className="md:text-5xl!">{t("visit.title")}</Heading>
          <p className="mt-4 text-lg">{t("visit.lead")}</p>
          <ol className="mt-8 space-y-4">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-4">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-charcoal font-bold text-yellow">
                  {i + 1}
                </span>
                <span className="text-lg font-semibold">{s}</span>
              </li>
            ))}
          </ol>
          {wa && (
            <a href={wa} target="_blank" rel="noopener" className={buttonClass("whatsapp", "mt-8")}>
              <MessageCircle aria-hidden className="size-5" />
              {t("common.whatsapp")}
            </a>
          )}
        </div>

        <BookingForm />
      </div>
    </Section>
  );
}
