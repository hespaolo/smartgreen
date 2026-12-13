/* Originals in design-resources/pics/, one named webp master per kept frame
 * out in design-resources/photos/, plus CATALOG.md.
 *
 * sharp cannot decode HEIC here, so sips (macOS) decodes to a lossless TIFF
 * first. Orientation is applied to the pixels and every metadata block is
 * dropped: phone photos carry GPS, and a master is one copy away from being
 * published. The script fails if any original is neither catalogued nor
 * discarded, so a new photo dropped in the folder cannot be silently missed. */
import sharp from "sharp";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, statSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { PHOTOS, DISCARDED } from "./photos.mjs";

const ROOT = path.resolve(import.meta.dirname, "../..");
const PICS = path.join(ROOT, "design-resources/pics");
const OUT = path.join(ROOT, "design-resources/photos");
const MAX = 2560;

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    if (statSync(p).isDirectory()) return walk(p);
    return /\.(heic|jpe?g|png|webp)$/i.test(f) ? [p] : [];
  });
}

const originals = new Map(walk(PICS).map((p) => [path.basename(p), p]));
const known = new Set([...PHOTOS.map((p) => p.src), ...Object.keys(DISCARDED)]);
const unknown = [...originals.keys()].filter((f) => !known.has(f));
const missing = PHOTOS.filter((p) => !originals.has(p.src)).map((p) => p.src);
const names = PHOTOS.map((p) => p.name);
const dupes = names.filter((n, i) => names.indexOf(n) !== i);
if (unknown.length || missing.length || dupes.length) {
  if (unknown.length) console.error(`Not catalogued: ${unknown.join(", ")}`);
  if (missing.length) console.error(`Catalogued but not found: ${missing.join(", ")}`);
  if (dupes.length) console.error(`Duplicate names: ${dupes.join(", ")}`);
  process.exit(1);
}

const tmp = mkdtempSync(path.join(tmpdir(), "sg-photos-"));
const force = process.argv.includes("--force");
const rows = [];
for (const p of PHOTOS) {
  const out = path.join(OUT, `${p.name}.webp`);
  let input = originals.get(p.src);
  if (force || !existsSync(out)) {
    if (/\.heic$/i.test(input)) {
      const t = path.join(tmp, `${p.name}.tiff`);
      execFileSync("sips", ["-s", "format", "tiff", input, "--out", t], { stdio: "ignore" });
      input = t;
    }
    /* No withMetadata(): sharp writes none by default, which is the point. */
    await sharp(input).rotate()
      .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 90, effort: 5 }).toFile(out);
  }
  const m = await sharp(out).metadata();
  rows.push({ ...p, w: m.width, h: m.height });
}
rmSync(tmp, { recursive: true, force: true });

const table = rows.map((r) =>
  `| \`${r.name}.webp\` | ${r.src} | ${r.brand} | ${r.w}x${r.h} | ${r.faces ? "sì" : ""} | ${r.subject} |`).join("\n");
const disc = Object.entries(DISCARDED).map(([f, why]) => `| ${f} | ${why} |`).join("\n");
writeFileSync(path.join(OUT, "CATALOG.md"),
  `# Catalogo foto\n\nScritto da \`scripts/images/import-photos.mjs\` a partire da \`scripts/images/photos.mjs\`. ` +
  `Non modificare a mano: si corregge il catalogo e si rilancia lo script.\n\n` +
  `${rows.length} foto tenute, ${Object.keys(DISCARDED).length} scartate. Master webp q90, lato lungo al massimo ${MAX}px, ` +
  `orientamento applicato, metadati rimossi (GPS compreso).\n\n` +
  `| file | originale | brand | dimensioni | volti | soggetto |\n|---|---|---|---|---|---|\n${table}\n\n` +
  `## Scartate\n\n| originale | motivo |\n|---|---|\n${disc}\n`);
console.log(`${rows.length} masters in design-resources/photos/`);
