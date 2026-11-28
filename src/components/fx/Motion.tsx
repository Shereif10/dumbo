"use client";

/**
 * Thin client wrappers around React Bits components so server components can
 * use them with DUMBO defaults.
 */
import type { ReactNode } from "react";
import BlurText from "../reactbits/BlurText";
import CircularText from "../reactbits/CircularText";
import CountUp from "../reactbits/CountUp";
import Magnet from "../reactbits/Magnet";
import ScrollVelocity from "../reactbits/ScrollVelocity";

/** Paragraph that appears word by word. Words (not letters) keep Arabic joined. */
export function RevealText({ text, className = "" }: { text: string; className?: string }) {
  return <BlurText text={text} animateBy="words" direction="bottom" delay={60} className={className} />;
}

/** Rotating badge text around a child (like the brand's round badge). */
export function SpinBadge({ text, children, size = 150 }: { text: string; children?: ReactNode; size?: number }) {
  return (
    <CircularText text={text} size={size} fontSize={13} fontWeight={700} spinDuration={22} onHover="slowDown" color="#3A3C3D">
      {children}
    </CircularText>
  );
}

export function Counter({ to, className = "" }: { to: number; className?: string }) {
  return <CountUp to={to} duration={1.6} className={className} />;
}

export function MagneticButton({ children }: { children: ReactNode }) {
  return (
    <Magnet padding={60} magnetStrength={4} maxOffset={18}>
      {children}
    </Magnet>
  );
}

/** Scroll-reactive marquee of words with a small flower between them. */
export function WordsMarquee({ words }: { words: string[] }) {
  return (
    <ScrollVelocity
      texts={[words.join("  ✿  ")]}
      velocity={40}
      numCopies={4}
      fontSize="clamp(1.75rem, 4vw, 3rem)"
      fontWeight={800}
      color="#3A3C3D"
      gap={48}
      fadeEdges
      pauseOnHover
    />
  );
}
