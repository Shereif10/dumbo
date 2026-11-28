"use client";

import type { ReactNode } from "react";
import ClickSpark from "../reactbits/ClickSpark";

/** Brand-coloured sparks on every click (React Bits ClickSpark). */
export function Sparks({ children }: { children: ReactNode }) {
  return (
    <ClickSpark
      sparkColor={["#4DA9D9", "#FFD76B", "#F38166", "#86CEBE"]}
      sparkCount={9}
      sparkRadius={22}
      sparkSize={11}
      shape="star"
      duration={500}
      layer="front"
      className="min-h-dvh"
    >
      {children}
    </ClickSpark>
  );
}
