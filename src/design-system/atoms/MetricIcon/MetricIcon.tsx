import styles from "./MetricIcon.module.css";

/* A small custom set, drawn for this dashboard.
 *
 * docs/principi.md §5 records that the brand defines no icon set and flags
 * Lucide as a substitution. Hand rolling icons is normally the wrong instinct,
 * but these five are the exception the rule allows: greenhouse instrumentation
 * has no honest equivalent in a general library. There is no "conductivity"
 * glyph, and "pH" drawn as a generic droplet would be a decoration rather than
 * a label.
 *
 * House style, matched to the logo's hand drawn leaf outline: 24 box, 1.5
 * stroke, round caps and joins, open never filled, currentColor. */
const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const PATHS: Record<string, React.ReactNode> = {
  /* A column of liquid with a bulb: a thermometer, without the clip art. */
  temp: (
    <>
      <path {...P} d="M10 4.5a2 2 0 0 1 4 0v9.2a3.8 3.8 0 1 1-4 0Z" />
      <path {...P} d="M12 9v5.6" />
      <circle cx="12" cy="17.4" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  /* Saturated air: a droplet with the air line it sits in. */
  humidity: (
    <>
      <path {...P} d="M12 3.5c2.6 3.2 4.4 5.6 4.4 7.9a4.4 4.4 0 1 1-8.8 0c0-2.3 1.8-4.7 4.4-7.9Z" />
      <path {...P} d="M4 18.6c1.8 0 1.8 1.4 3.6 1.4s1.8-1.4 3.6-1.4 1.8 1.4 3.6 1.4 1.8-1.4 3.6-1.4" />
    </>
  ),
  /* A scale tipping: acid one side, base the other. */
  ph: (
    <>
      <path {...P} d="M12 4.6v14.8" />
      <path {...P} d="M5 8.4h14" />
      <path {...P} d="M5 8.4 2.8 13.4a2.6 2.6 0 0 0 4.4 0Z" />
      <path {...P} d="M19 8.4l-2.2 5a2.6 2.6 0 0 0 4.4 0Z" />
      <path {...P} d="M9 19.4h6" />
    </>
  ),
  /* Charge moving through solution: two plates and the current between them. */
  ec: (
    <>
      <path {...P} d="M6 4.8v14.4" />
      <path {...P} d="M18 4.8v14.4" />
      <path {...P} d="M13 8.4 10 12h3.6l-3 3.8" />
      <path {...P} d="M6 12h2.2M15.8 12H18" />
    </>
  ),
  /* A grow bar and what falls from it. */
  light: (
    <>
      <path {...P} d="M4.5 5.4h15v3.2h-15z" />
      <path {...P} d="M7.4 12v2.4M12 12v4.4M16.6 12v2.4" />
      <path {...P} d="M9.6 19.4h4.8" />
    </>
  ),
};

export function MetricIcon({ name, size = 22 }: { name: string; size?: number }) {
  const path = PATHS[name];
  if (!path) return null;
  return (
    <svg
      className={`sg-icon ${styles.icon}`}
      width={size} height={size} viewBox="0 0 24 24"
      aria-hidden="true" focusable="false"
    >
      {path}
    </svg>
  );
}
