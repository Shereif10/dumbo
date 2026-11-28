import { getTranslations } from "next-intl/server";
import { ArrowUpLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { bookHref } from "../nav";
import { Flower } from "../Shapes";
import { MagneticButton } from "../fx/Motion";
import { DisplayHeading, Eyebrow, Section } from "../ui";

/** "Come see it yourself" closing band with the big round button (Figma). */
export async function VisitBand() {
  const t = await getTranslations();
  const steps = t.raw("visit.steps") as string[];
  return (
    <Section tone="yellow" labelledBy="band-title">
      <Flower className="absolute start-[45%] top-10 hidden size-16 md:block" color="text-mint" />
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <Eyebrow>{t("home.bandEyebrow")}</Eyebrow>
          <DisplayHeading id="band-title" className="md:text-[4.5rem]">{t("home.bandTitle")}</DisplayHeading>
          <p className="mt-6 max-w-2xl text-lg md:text-xl">{t("home.bandBody")}</p>
        </div>
        <MagneticButton>
        <Link
          href={bookHref}
          className="group mx-auto flex size-52 flex-col items-center justify-center gap-3 rounded-full bg-charcoal text-white transition-transform hover:scale-105 md:size-64"
        >
          <ArrowUpLeft aria-hidden className="size-14 text-yellow ltr:-scale-x-100 md:size-20" />
          <span className="text-xl font-bold md:text-2xl">{t("common.bookVisit")}</span>
        </Link>
        </MagneticButton>
      </div>
      <ol className="mt-12 grid gap-4 border-t border-charcoal/20 pt-6 sm:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-3 text-lg font-semibold">
            <span className="text-sm font-bold text-charcoal/70">{String(i + 1).padStart(2, "0")}</span>
            {s}
          </li>
        ))}
      </ol>
    </Section>
  );
}
