/* Solve for the scrim opacity this specific image needs.
 *
 * docs/principi.md §8 says to compute the overlay rather than eyeball it, and to
 * measure at the image's LOWEST CONTRAST region, not at one convenient point.
 *
 * The subtlety that matters: --scrim-photo is a GRADIENT, not a flat wash. It
 * is at full strength along the bottom edge and has faded to nothing by 90%
 * up. Text sitting high in the text zone therefore gets far less scrim than
 * text sitting low. A solver that assumes a uniform alpha reports a contrast
 * the browser never actually paints.
 *
 * So: sample the text zone row by row, apply the gradient's alpha AT THAT ROW,
 * and take the worst row. An image that still cannot clear its target at
 * MAX_ALPHA is rejected, because past that the photograph is destroyed and the
 * right answer is a different frame, not a heavier scrim. */
import sharp from "sharp";
import { alphaAt } from "./scrim-stops.mjs";

const MAX_ALPHA = 0.75;
/* A floor, independent of contrast. Display type over a photograph needs
   visual separation from it, not only a passing ratio, and the master-level
   measurement cannot know how the browser will crop the frame at a given
   viewport. scripts/check/contrast-on-photo.mjs is the authoritative check and
   measures the rendered page; this is the asset-level gate underneath it. */
const MIN_ALPHA = 0.35;
const SCRIM_RGB = { green: [17, 17, 17], greenspace: [20, 15, 12], terra: [16, 20, 10] };
const ROWS = 24; /* sample bands across the zone */

const srgbToLin = (c) => {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
};
const relLum = (r, g, b) =>
  0.2126 * srgbToLin(r) + 0.7152 * srgbToLin(g) + 0.0722 * srgbToLin(b);
const contrast = (l1, l2) =>
  (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

export async function measureScrim(file, zones, scope = "green") {
  if (!zones || zones.length === 0) return { opacity: null, measured: null, ok: true, worstU: null };

  let required = 0;
  let reported = null;
  for (const zone of zones) {
    const r = await measureZone(file, zone, zone.target, scope);
    if (!r.ok) return { opacity: null, measured: null, ok: false, worstU: null };
    if (r.opacity !== null && r.opacity >= required) { required = r.opacity; reported = r; }
    if (reported === null) reported = r;
  }
  const opacity = Math.max(required, MIN_ALPHA);
  return { opacity, measured: reported?.measured ?? null, ok: true, worstU: reported?.worstU ?? null };
}

async function measureZone(file, textZone, target, scope) {

  const meta = await sharp(file).metadata();
  const left = Math.round(textZone.x * meta.width);
  const top = Math.round(textZone.y * meta.height);
  const width = Math.round(textZone.w * meta.width);
  const height = Math.round(textZone.h * meta.height);

  const { data, info } = await sharp(file)
    .extract({ left, top, width, height })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  /* Per band: the 99th percentile luminance, the brightest ground white type
     has to survive there, plus how far up the element that band sits. */
  const bands = [];
  const bandH = Math.max(1, Math.floor(info.height / ROWS));
  for (let b = 0; b < ROWS; b++) {
    const y0 = b * bandH;
    const y1 = b === ROWS - 1 ? info.height : y0 + bandH;
    const lums = [];
    for (let y = y0; y < y1; y++) {
      for (let x = 0; x < info.width; x++) {
        const o = (y * info.width + x) * info.channels;
        lums.push(relLum(data[o], data[o + 1], data[o + 2]));
      }
    }
    if (!lums.length) continue;
    lums.sort((a, b) => a - b);
    const worst = lums[Math.floor(lums.length * 0.99)];
    /* Absolute y of this band's midpoint, as a fraction of the whole image,
       converted to distance up from the bottom, which is what `to top` uses. */
    const yAbs = (top + (y0 + y1) / 2) / meta.height;
    bands.push({ u: 1 - yAbs, worst });
  }

  const scrim = SCRIM_RGB[scope];
  const scrimLum = relLum(scrim[0], scrim[1], scrim[2]);
  const white = relLum(255, 255, 255);

  for (let a = 0; a <= MAX_ALPHA + 1e-9; a += 0.02) {
    let minC = Infinity;
    let worstU = null;
    for (const band of bands) {
      const alpha = alphaAt(band.u, a);
      const composited = band.worst * (1 - alpha) + scrimLum * alpha;
      const c = contrast(white, composited);
      if (c < minC) { minC = c; worstU = band.u; }
    }
    if (minC >= target) {
      return {
        opacity: Math.min(MAX_ALPHA, Math.round(a * 50) / 50),
        measured: minC,
        ok: true,
        worstU,
      };
    }
  }
  return { opacity: null, measured: null, ok: false, worstU: null };
}
