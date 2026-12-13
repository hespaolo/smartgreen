/* Masters in, AVIF ladder plus one WebP fallback out, manifest written.
 * Budgets from docs/principi.md §7 are asserted here, at author time, so an
 * oversized hero can never reach a Lighthouse run. */
import sharp from "sharp";
import { mkdir, writeFile, readdir, stat, rm, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import path from "node:path";
import { measureScrim } from "./measure-scrim.mjs";
import { assertStopsMatchCss } from "./scrim-stops.mjs";
import { MEDIA_SOURCES as SOURCES } from "./sources.mjs";

const ROOT = path.resolve(import.meta.dirname, "../..");
const SRC = path.join(ROOT, "design-resources/generated");
const PHOTOS = path.join(ROOT, "design-resources/photos");
const OUT = path.join(ROOT, "public/media");
const WIDTHS = [480, 768, 1024, 1440, 1920, 2400];
const FALLBACK = 1440;

const HERO_MAX = 200 * 1024;
const OTHER_MAX = 150 * 1024;

/* The registry is scripts/images/sources.mjs. Kept as plain JS so the script runs
   with no build step. */

await assertStopsMatchCss(path.join(ROOT, "src/styles/tokens/colors.css"));

/* zoom below 1 crops tighter than the largest frame of that shape, for a slot
   that wants a detail of the master, such as a face out of a waist-up shot. */
async function cropToAspect(master, aspect, focal, zoom = 1) {
  if (!aspect) return { input: master, focal };
  const m = await sharp(master).metadata();
  let w = m.width, h = Math.round(m.width / aspect);
  if (h > m.height) { h = m.height; w = Math.round(m.height * aspect); }
  w = Math.round(w * zoom); h = Math.round(h * zoom);
  if (w === m.width && h === m.height) return { input: master, focal };
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const left = clamp(Math.round(focal.x * m.width - w / 2), 0, m.width - w);
  const top = clamp(Math.round(focal.y * m.height - h / 2), 0, m.height - h);
  const input = await sharp(master).extract({ left, top, width: w, height: h }).png().toBuffer();
  const round = (v) => Math.round(v * 100) / 100;
  return {
    input,
    focal: { x: round(clamp((focal.x * m.width - left) / w, 0, 1)), y: round(clamp((focal.y * m.height - top) / h, 0, 1)) },
  };
}

const manifest = {};
const report = [];

for (const s of SOURCES) {
  const master = s.photo ? path.join(PHOTOS, `${s.photo}.webp`) : path.join(SRC, `${s.id}.png`);
  if (!existsSync(master)) { report.push(`skip   ${s.id}  (no master yet)`); continue; }

  /* A photo master keeps the camera's own shape, portrait or landscape. When
     the slot is a different shape the master is cropped to it first, around
     the focal point, so the ladder never ships the rows the frame will cut
     away and the scrim is measured on what is actually painted. */
  const cropped = await cropToAspect(master, s.aspect, s.focal, s.zoom);
  const focal = cropped.focal;
  /* A background that must read as texture, not as a subject: blurred once
     here rather than with a CSS filter repainted on every scroll frame. A
     blurred frame also compresses to almost nothing. */
  const input = s.blur
    ? await sharp(cropped.input).resize({ width: 1600 }).blur(s.blur).png().toBuffer()
    : cropped.input;
  const meta = await sharp(input).metadata();
  const dir = path.join(OUT, s.id);
  /* Rebuild the folder rather than write into it. Narrowing a ladder left the
     old wide renditions on disk, where the budget check still found them and
     the server would still have served them. */
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });

  /* An image that is only ever painted inside a card does not need the top of
     the ladder built, let alone shipped. */
  const ceiling = Math.min(meta.width, s.maxWidth ?? Infinity);
  const widths = WIDTHS.filter((w) => w <= ceiling);
  const fbTarget = Math.min(ceiling, FALLBACK);
  if (!widths.includes(fbTarget)) widths.push(fbTarget);
  widths.sort((a, b) => a - b);

  let worstBytes = 0;
  for (const w of widths) {
    const file = path.join(dir, `${s.id}-${w}.avif`);
    await sharp(input).resize({ width: w }).avif({ quality: 52, effort: 6 }).toFile(file);
    const bytes = (await stat(file)).size;
    if (w <= 1920) worstBytes = Math.max(worstBytes, bytes);
  }
  const fb = fbTarget;
  /* WebP rather than JPEG for the one browser in a hundred without AVIF:
     every engine that lacks AVIF has had WebP for years, and it is smaller. */
  await sharp(input).resize({ width: fb }).webp({ quality: 74, effort: 6 })
    .toFile(path.join(dir, `${s.id}-${fb}.webp`));

  /* A top-anchored scrim is the bottom one mirrored, so the solver runs on
     the frame flipped upside down with the zones mirrored to match. */
  const scrim = s.scrimFrom === "top"
    ? await measureScrim(
        await sharp(input).flip().png().toBuffer(),
        s.zones.map((z) => ({ ...z, y: 1 - z.y - z.h })),
        s.scope,
      )
    : await measureScrim(input, s.zones, s.scope);
  if (!scrim.ok) {
    report.push(`REJECT ${s.id}  text zone needs more than 0.75 scrim. Reshoot this frame.`);
    continue;
  }

  const cap = s.id === "img-01-hero" ? HERO_MAX : OTHER_MAX;
  const overBudget = worstBytes > cap;

  /* The files keep stable names and are served immutable for a year, so a
     changed image would never reach a returning visitor. The version is a
     hash of what was encoded, appended to every URL. */
  const v = createHash("sha1").update(await sharp(input).raw().toBuffer()).digest("hex").slice(0, 8);
  manifest[s.id] = {
    v,
    width: meta.width, height: meta.height,
    widths, fallbackWidth: fb,
    focal,
    scrimOpacity: scrim.opacity,
  };
  report.push(
    `${overBudget ? "OVER  " : "ok    "} ${s.id}  ${meta.width}x${meta.height}  ` +
    `worst ${(worstBytes / 1024).toFixed(0)}KB / ${(cap / 1024).toFixed(0)}KB  ` +
    `scrim ${scrim.opacity ?? "n/a"}${scrim.measured ? ` (${scrim.measured.toFixed(2)}:1)` : ""}`,
  );
}

/* An id that left the registry leaves its folder behind, and the server would
   keep serving it. Anything under public/media that is not a registered id
   (or the video folder) goes. */
for (const d of await readdir(OUT)) {
  if (d !== "video" && !SOURCES.some((s) => s.id === d)) {
    await rm(path.join(OUT, d), { recursive: true, force: true });
    report.push(`gone   ${d}  (no longer in sources.mjs)`);
  }
}

let videoVersion = "0";
{
  const h = createHash("sha1");
  for (const f of ["hero-1280.webm", "hero-1280.mp4", "hero-1600.webm", "hero-1600.mp4"]) {
    const file = path.join(OUT, "video", f);
    if (existsSync(file)) h.update(await readFile(file));
  }
  videoVersion = h.digest("hex").slice(0, 8);
}

const ids = SOURCES.map((s) => `  | ${JSON.stringify(s.id)}`).join("\n");
await writeFile(
  path.join(ROOT, "src/media/manifest.generated.ts"),
  `/* Written by scripts/images/build-derivatives.mjs. Do not edit by hand.\n` +
  `   Until an image has been generated, measured and encoded, its id is simply\n` +
  `   absent here and Photo renders a labelled placeholder slot. */\n` +
  `export type MediaEntry = {\n  v: string;\n  width: number;\n  height: number;\n  widths: number[];\n` +
  `  fallbackWidth: number;\n  focal: { x: number; y: number };\n  scrimOpacity: number | null;\n};\n\n` +
  `export const MEDIA: Record<string, MediaEntry | undefined> = ${JSON.stringify(manifest, null, 2)};\n\n` +
  `export type MediaId =\n${ids};\n\n` +
  `/* Hash of the hero loop renditions, for the same cache reason. */\n` +
  `export const HERO_VIDEO_VERSION = ${JSON.stringify(videoVersion)};\n`,
  "utf8",
);

console.log(report.join("\n"));
const over = report.filter((r) => r.startsWith("OVER") || r.startsWith("REJECT"));
if (over.length) { console.error(`\n${over.length} image(s) failed budget or contrast.`); process.exit(1); }
