import { Logo } from "@/design-system/atoms/Logo/Logo";
import styles from "./LogoLockup.module.css";

/* The horizontal lockup. The first design brief specified a `lockup` prop but shipped no
   lockup asset; the brand book does show it, on p.8 for the parent brand and
   p.11 for the unit:
 *
   green      = rounded mark + "SmartGreen" in Noto Serif
   greenspace = pointy mark  + "SmartGreen" in Noto Serif, with "space" set
                below in Prompt, in sand
   terra      = rounded mark + "SmartGreen" in Noto Serif, with "terra" set
                below in Prompt, in pale leaf green. Not in the brand book:
                measured off the team's own design-resources/smartGreenTERRA.png
 *
   The two variants never share a surface, which the Logo atom already
   enforces, so a lockup is always one or the other. */
export function LogoLockup({
  unit = "green", size = 44, tone = "ink", label,
}: {
  unit?: "green" | "greenspace" | "terra";
  size?: number;
  tone?: "ink" | "paper";
  label: string;
}) {
  return (
    <span className={`${styles.root} ${styles[tone]}`} role="img" aria-label={label}>
      <Logo unit={unit === "greenspace" ? "greenspace" : "green"} size={size} tone={tone} label="" />
      <span className={styles.words} style={{ ["--lockup-size" as string]: `${size}px` }}>
        <span className={styles.name}>SmartGreen</span>
        {unit === "greenspace" ? <span className={styles.unit}>space</span> : null}
        {unit === "terra" ? <span className={`${styles.unit} ${styles.terra}`}>terra</span> : null}
      </span>
    </span>
  );
}
