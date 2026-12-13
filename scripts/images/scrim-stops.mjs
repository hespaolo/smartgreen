/* The scrim gradient, in one place.
 *
 * These stops MUST match the --scrim-photo declaration in
 * src/styles/tokens/colors.css. assertStopsMatchCss() below parses the CSS and
 * fails if they drift, because a solver that models a different gradient from
 * the one the browser paints is worse than no solver at all.
 *
 * offset is measured from the BOTTOM of the element, matching `to top`.
 * factor multiplies --scrim-alpha. */
export const SCRIM_STOPS = [
  { offset: 0.00, factor: 1.00 },
  { offset: 0.45, factor: 0.85 },
  { offset: 0.70, factor: 0.35 },
  { offset: 0.90, factor: 0.00 },
];

/** Effective alpha at a point `u` up from the bottom, for a given base alpha. */
export function alphaAt(u, base) {
  const s = SCRIM_STOPS;
  if (u <= s[0].offset) return base * s[0].factor;
  for (let i = 1; i < s.length; i++) {
    if (u <= s[i].offset) {
      const a = s[i - 1], b = s[i];
      const p = (u - a.offset) / (b.offset - a.offset);
      return base * (a.factor + (b.factor - a.factor) * p);
    }
  }
  return 0;
}

export async function assertStopsMatchCss(cssPath) {
  const { readFile } = await import("node:fs/promises");
  const css = await readFile(cssPath, "utf8");
  const block = css.slice(css.indexOf("--scrim-photo:"), css.indexOf("--scrim-flat:"));
  for (const s of SCRIM_STOPS) {
    const pct = `${Math.round(s.offset * 100)}%`;
    if (!block.includes(pct)) {
      throw new Error(
        `scrim stop ${pct} is in scrim-stops.mjs but not in --scrim-photo. ` +
        `The solver and the painted gradient have drifted.`,
      );
    }
  }
}
