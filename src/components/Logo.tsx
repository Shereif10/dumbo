import Image from "next/image";
import { asset } from "@/lib/asset";

type Variant = "blue" | "white";

const sources: Record<Variant, { src: string; w: number; h: number }> = {
  blue: { src: asset("/brand/dumbo-wordmark-blue.svg"), w: 228, h: 121 },
  white: { src: asset("/brand/dumbo-wordmark-white.svg"), w: 228, h: 121 },
};

export function Logo({
  variant = "blue",
  className,
  priority,
}: {
  variant?: Variant;
  className?: string;
  priority?: boolean;
}) {
  const s = sources[variant];
  return (
    <Image
      src={s.src}
      width={s.w}
      height={s.h}
      alt="DUMBO"
      priority={priority}
      className={className}
    />
  );
}
