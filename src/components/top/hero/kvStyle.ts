import type { CSSProperties } from "react";

export const vars = (v: Record<string, string | number>) => v as CSSProperties;

export const blinkVars = (blink: { duration: number; delay: number }) =>
  vars({ "--blink-d": `${blink.duration}s`, "--blink-delay": `${blink.delay}s` });
