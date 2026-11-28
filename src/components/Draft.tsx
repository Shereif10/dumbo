import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Sparkles } from "lucide-react";

/**
 * Marks placeholder content written until the nursery confirms the real
 * information. Search the codebase for <Draft / <DraftBlock to find every
 * spot that needs replacing.
 */
export function Draft({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const t = useTranslations("draft");
  const tones = {
    light: "border-coral/70 bg-white/80 text-[#9a3412]",
    dark: "border-white/50 bg-white/10 text-white",
  };
  return (
    <span
      title={t("hint")}
      className={`inline-flex shrink-0 items-center gap-1 rounded-full border border-dashed px-2.5 py-0.5 text-xs font-semibold ${tones[tone]} ${className}`}
    >
      <Sparkles aria-hidden className="size-3" />
      {t("label")}
      <span className="sr-only">: {t("hint")}</span>
    </span>
  );
}

/** A block of draft content: dashed outline with the marker in its corner. */
export function DraftBlock({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-[var(--radius-card)] border-2 border-dashed border-coral/60 p-5 pt-7 ${className}`}>
      <Draft className="absolute -top-3 start-4" />
      {children}
    </div>
  );
}
