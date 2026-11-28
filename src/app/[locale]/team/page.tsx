import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { BadgeCheck, UserRound } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { PageHero, Section } from "@/components/ui";
import { ShapedPhoto } from "@/components/Shapes";
import { Draft } from "@/components/Draft";
import { Management } from "@/components/sections/About";

export async function generateMetadata(props: PageProps<"/[locale]/team">): Promise<Metadata> {
  const { locale } = await props.params;
  return pageMetadata(locale, "/team", "draft.team.title", "draft.team.lead");
}

const tints = ["bg-yellow", "bg-mint", "bg-pink", "bg-blue/40", "bg-cream", "bg-yellow"];

export default async function TeamPage() {
  const t = await getTranslations();
  const roles = t.raw("draft.team.roles") as { role: string; name: string; confirmed: boolean }[];

  return (
    <>
      <PageHero
        title={t("draft.team.title")}
        lead={t("draft.team.lead")}
        tone="pink"
        media={<ShapedPhoto photo="teamCircle" shape="circle" aspect="aspect-square" priority sizes="(min-width: 1024px) 380px, 80vw" />}
      />
      <Section>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((r, i) => (
            <li key={r.role} className="flex items-center gap-4 rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-charcoal/5">
              <span className={`inline-flex size-16 shrink-0 items-center justify-center rounded-full ${tints[i % tints.length]}`}>
                <UserRound aria-hidden className="size-8" />
              </span>
              <div>
                <p className="text-lg font-bold">{r.role}</p>
                <p className="text-charcoal/80" lang={r.confirmed ? "en" : undefined}>{r.name}</p>
                <div className="mt-1.5">
                  {r.confirmed ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-blue">
                      <BadgeCheck aria-hidden className="size-4" />
                    </span>
                  ) : (
                    <Draft />
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="cream">
        <Management />
      </Section>
    </>
  );
}
