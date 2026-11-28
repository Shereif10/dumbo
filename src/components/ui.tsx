import type { ComponentProps, ReactNode } from "react";
import { ArrowLeft, Clock } from "lucide-react";
import { Link } from "@/i18n/navigation";

/** "Read more" link used at the end of homepage sections. */
export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="mt-10 inline-flex items-center gap-2 font-semibold text-ink-blue underline-offset-4 hover:underline"
    >
      {children}
      <ArrowLeft aria-hidden className="size-4 ltr:rotate-180" />
    </Link>
  );
}

/** Title band at the top of inner pages. */
export function PageHero({
  title,
  lead,
  tone = "mint",
  children,
  media,
}: {
  title: string;
  lead?: string;
  tone?: "mint" | "blue" | "yellow" | "pink" | "cream";
  children?: ReactNode;
  /** Optional shaped photo shown beside the title. */
  media?: ReactNode;
}) {
  const tones = { mint: "bg-mint", blue: "bg-blue", yellow: "bg-yellow", pink: "bg-pink", cream: "bg-cream" };
  return (
    <section className={`relative overflow-hidden ${tones[tone]}`}>
      <span aria-hidden className="blob -end-24 -top-24 size-80 bg-offwhite opacity-60" />
      <span aria-hidden className="blob -bottom-24 start-1/4 size-64 bg-yellow opacity-50" />
      <div
        className={`container-site relative grid items-center gap-10 py-14 md:py-20 ${media ? "lg:grid-cols-[1.3fr_1fr]" : ""}`}
      >
        <div>
          <h1 className="font-display text-[2.5rem] leading-[1.08] font-extrabold text-balance md:text-[4rem]">
            {title}
          </h1>
          {lead && <p className="mt-5 max-w-2xl text-lg md:text-xl">{lead}</p>}
          {children}
        </div>
        {media && <div className="relative mx-auto w-full max-w-sm lg:me-0">{media}</div>}
      </div>
    </section>
  );
}

type ButtonVariant = "primary" | "secondary" | "whatsapp";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

const buttonVariants: Record<ButtonVariant, string> = {
  primary: "bg-charcoal text-white hover:bg-black",
  secondary:
    "border-2 border-charcoal bg-transparent text-charcoal hover:bg-charcoal hover:text-white",
  whatsapp: "bg-white text-charcoal ring-1 ring-charcoal/15 hover:bg-offwhite",
};

export function buttonClass(variant: ButtonVariant = "primary", extra = "") {
  return `${buttonBase} ${buttonVariants[variant]} ${extra}`;
}

export function Section({
  id,
  tone = "offwhite",
  className = "",
  children,
  labelledBy,
}: {
  id?: string;
  tone?: "offwhite" | "cream" | "blue" | "mint" | "yellow" | "pink" | "white";
  className?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  const tones = {
    offwhite: "bg-offwhite",
    cream: "bg-cream",
    blue: "bg-blue",
    mint: "bg-mint",
    yellow: "bg-yellow",
    pink: "bg-pink",
    white: "bg-white",
  } as const;
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative scroll-mt-24 overflow-hidden py-18 md:py-28 ${tones[tone]} ${className}`}
    >
      <div className="container-site relative">{children}</div>
    </section>
  );
}

/** Small section label; with `index` it reads like the Figma "01 / THE DUMBO WAY". */
export function Eyebrow({ children, index }: { children: ReactNode; index?: number }) {
  return (
    <p className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-charcoal/80 uppercase ltr:tracking-wider">
      {index !== undefined ? (
        <span className="font-bold text-charcoal">{String(index).padStart(2, "0")} /</span>
      ) : (
        <span aria-hidden className="size-2 rounded-full bg-coral" />
      )}
      {children}
    </p>
  );
}

/** Big editorial heading used in homepage sections. */
export function DisplayHeading({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`font-display text-[2.25rem] leading-[1.1] font-extrabold text-balance md:text-[3.75rem] ${className}`}
    >
      {children}
    </h2>
  );
}

export function Heading({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`font-display text-[1.75rem] leading-tight font-extrabold text-balance md:text-[2.5rem] ${className}`}
    >
      {children}
    </h2>
  );
}

/** Visible marker for content the client hasn't confirmed yet. */
export function Pending({ label, className = "" }: { label: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-dashed border-charcoal/40 bg-white/70 px-3 py-1 text-sm text-charcoal/80 ${className}`}
    >
      <Clock aria-hidden className="size-3.5" />
      {label}
    </span>
  );
}

export function Card({ className = "", ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`rounded-[var(--radius-card)] bg-white p-6 shadow-[0_1px_0_rgba(58,60,61,0.06)] ring-1 ring-charcoal/5 md:p-8 ${className}`}
      {...props}
    />
  );
}
