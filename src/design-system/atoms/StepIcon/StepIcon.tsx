/* The four process glyphs, in the house style of MetricIcon: 24 box, 1.5
   stroke, round caps and joins, open never filled, currentColor. */
const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const PATHS = {
  /* Germination: a seed split open, the first root down, the first shoot up. */
  s1: (
    <>
      <path {...P} d="M8.2 15.2c0-2.3 1.7-4.2 3.8-4.2s3.8 1.9 3.8 4.2-1.7 3.8-3.8 3.8-3.8-1.5-3.8-3.8Z" />
      <path {...P} d="M12 11V6.6" />
      <path {...P} d="M12 8.2c0-1.9 1.4-3.3 3.4-3.4-.1 2-1.5 3.4-3.4 3.4Z" />
      <path {...P} d="M12 19v2.2" />
    </>
  ),
  /* Transplant: a seedling lifted into a cup on the tower. */
  s2: (
    <>
      <path {...P} d="M8 13.5h8l-1 6.5H9Z" />
      <path {...P} d="M12 13.5V8.5" />
      <path {...P} d="M12 10c-2.1 0-3.6-1.5-3.6-3.6 2.1 0 3.6 1.5 3.6 3.6Z" />
      <path {...P} d="M12 9.2c0-2.1 1.5-3.6 3.6-3.6 0 2.1-1.5 3.6-3.6 3.6Z" />
      <path {...P} d="M5 16.5h1.5M17.5 16.5H19" />
    </>
  ),
  /* Closed loop: a drop inside a circuit that returns on itself. */
  s3: (
    <>
      <path {...P} d="M19.2 9.5A7.6 7.6 0 0 0 5.4 8" />
      <path {...P} d="M5.2 4.8v3.4h3.4" />
      <path {...P} d="M4.8 14.5A7.6 7.6 0 0 0 18.6 16" />
      <path {...P} d="M18.8 19.2v-3.4h-3.4" />
      <path {...P} d="M12 8.8c1.3 1.6 2.2 2.8 2.2 3.9a2.2 2.2 0 1 1-4.4 0c0-1.1.9-2.3 2.2-3.9Z" />
    </>
  ),
  /* Harvest: a strawberry, calyx and all. */
  s4: (
    <>
      <path {...P} d="M12 20.5c-3.6-1.4-6-4.6-6-8 0-1.8 1.3-3 3-3 1.2 0 2.2.5 3 1 .8-.5 1.8-1 3-1 1.7 0 3 1.2 3 3 0 3.4-2.4 6.6-6 8Z" />
      <path {...P} d="M9 9.6 12 7.5l3 2.1M12 7.5V4.5" />
      <path {...P} d="M10 13.5h.01M14 13.5h.01M12 16.2h.01" />
    </>
  ),
} as const;

export type StepKey = keyof typeof PATHS;

export function StepIcon({ step, size = 24, className }: { step: StepKey; size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width={size} height={size} className={["sg-icon", className].filter(Boolean).join(" ")}>
      {PATHS[step]}
    </svg>
  );
}
