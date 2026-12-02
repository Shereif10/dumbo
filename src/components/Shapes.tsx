import Image from "next/image";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { type PhotoKey, photoPosition, photos } from "@/config/photos";

/**
 * Organic photo frames inspired by the Figma homepage: arches, soft blobs,
 * leaf corners and circles. Corner radii use logical properties so the
 * shapes mirror correctly in RTL.
 */
export type FrameShape = "arch" | "blob" | "leaf" | "circle" | "pill" | "soft";

const shapes: Record<FrameShape, string> = {
  arch: "rounded-t-[999px] rounded-b-[var(--radius-media)]",
  blob: "rounded-[46%_54%_42%_58%/55%_45%_55%_45%]",
  leaf: "rounded-ss-[160px] rounded-ee-[160px] rounded-se-[28px] rounded-es-[28px]",
  circle: "rounded-full",
  pill: "rounded-[999px]",
  soft: "rounded-[var(--radius-media)]",
};

export async function ShapedPhoto({
  photo,
  shape = "soft",
  className = "",
  sizes = "(min-width: 1024px) 40vw, 90vw",
  priority,
  aspect = "aspect-[4/5]",
}: {
  photo: PhotoKey;
  shape?: FrameShape;
  className?: string;
  sizes?: string;
  priority?: boolean;
  aspect?: string;
}) {
  const t = await getTranslations("photos");
  const p = photos[photo];
  return (
    <div className={`relative overflow-hidden ${shapes[shape]} ${aspect} ${className}`}>
      <Image
        src={p.src}
        alt={t(photo)}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={photoPosition[photo] ? { objectPosition: photoPosition[photo] } : undefined}
      />
    </div>
  );
}

/** Tilted note card ("sticker") like the yellow notes in the Figma design. */
export function Sticker({
  children,
  tone = "yellow",
  className = "",
}: {
  children: ReactNode;
  tone?: "yellow" | "pink" | "mint" | "white";
  className?: string;
}) {
  const tones = { yellow: "bg-yellow", pink: "bg-pink", mint: "bg-mint", white: "bg-white" };
  return (
    <p
      className={`absolute z-10 max-w-[13rem] -rotate-6 rounded-[18px] px-5 py-3 text-base leading-snug font-semibold shadow-lg rtl:rotate-6 ${tones[tone]} ${className}`}
    >
      {children}
    </p>
  );
}

/** Six-petal flower accent (coral in the Figma hero). */
export function Flower({ className = "", color = "text-coral" }: { className?: string; color?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={`${color} ${className}`}>
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <circle key={deg} cx="50" cy="26" r="22" fill="currentColor" transform={`rotate(${deg} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="10" fill="#FFD76B" />
    </svg>
  );
}

/** Large soft circle placed behind a photo ("sunshine backdrop"). */
export function Backdrop({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`absolute rounded-full ${className}`} />;
}
