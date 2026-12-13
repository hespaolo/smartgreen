"use client";
import { useBrandScope } from "@/design-system/primitives/BrandScopeMarker";
import styles from "./Logo.module.css";

/* Two marks that must never share a surface. Rounded leaves are Smart Green
   and its Terra unit, pointy leaves are Smart Greenspace. The mark is monochrome and is
   never tinted. Rendered as a mask so one cacheable file serves both tones
   and neither 10KB nor 32KB of path data lands in the HTML. */
const SOURCES = {
  green: { file: "/brand/logo-smartgreen-rounded.svg", ratio: 477 / 516 },
  greenspace: { file: "/brand/logo-smartgreenspace-pointy.svg", ratio: 515 / 534 },
} as const;

export function Logo({
  unit = "green", size = 40, tone = "ink", label,
}: {
  unit?: "green" | "greenspace";
  size?: number;
  tone?: "ink" | "paper" | "current";
  label: string;
}) {
  /* The rule that the two marks never share a surface is enforced rather
     than trusted: the pointy mark may only render inside a Greenspace scope,
     and the rounded mark never inside one. Terra is a rounded-leaf scope. A
     violation throws during prerender, so it fails the build rather than
     shipping. */
  const scope = useBrandScope();
  if (unit === "greenspace" && scope !== "greenspace") {
    throw new Error("[logo] the Smart Greenspace mark may only render inside a Greenspace scope.");
  }
  if (unit === "green" && scope === "greenspace") {
    throw new Error("[logo] the Smart Green mark may not render inside a Greenspace scope.");
  }

  const src = SOURCES[unit];
  return (
    <span
      /* Inside a lockup the parent carries the accessible name, so the mark
         itself becomes decorative rather than announcing the brand twice. */
      role={label ? "img" : "presentation"}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className={`${styles.mark} ${styles[tone]}`}
      style={{
        width: Math.round(size * src.ratio),
        height: size,
        ["--mark" as string]: `url(${src.file})`,
      }}
    />
  );
}
