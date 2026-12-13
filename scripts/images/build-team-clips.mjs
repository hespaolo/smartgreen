/* Web encodes of the team's own clips (catalogue: scripts/images/videos.mjs).
 *
 * Phone footage, vertical, shown small inside a card, never full bleed: one
 * 480 wide rendition is already twice what a card is painted at on a phone.
 * Every metadata block is dropped on the way out, as for the photographs.
 *
 * The two build clips run at 1.5x, which reads as a work log rather than a
 * wait. The whiteboard clip keeps its real speed and is trimmed to the stretch
 * where the drawing happens, because people talking sped up reads as a joke.
 *
 * Output: public/media/video/team-<slug>-<hash>.{mp4,webm}, a poster master
 * per clip in design-resources/generated/<posterId>.png for
 * build-derivatives.mjs, and src/media/clips.generated.ts with the file stems.
 * /media/* is cached for a year, so the hash in the name is the cache key. */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, rmSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const SRC = path.join(ROOT, "design-resources/video-team");
const OUT = path.join(ROOT, "public/media/video");
const GEN = path.join(ROOT, "design-resources/generated");

export const CLIPS = [
  { slug: "montaggio-growbox", src: "montaggio-growbox-tenda-01.mov", speed: 1.5, posterAt: 4.5, posterId: "img-uni-10-growbox" },
  { slug: "montaggio-teca", src: "montaggio-teca-legno-01.mov", speed: 1.5, posterAt: 6, posterId: "img-uni-11-teca" },
  { slug: "lavagna", src: "lavagna-molecola-laboratorio-01.mov", speed: 1, trim: [9, 27], posterAt: 0.5, posterId: "img-uni-12-lavagna" },
];

const WIDTH = 480;
const ff = (args) => execFileSync("ffmpeg", ["-y", "-v", "error", ...args], { stdio: ["ignore", "pipe", "pipe"] });

mkdirSync(OUT, { recursive: true });
mkdirSync(GEN, { recursive: true });
const stems = {};
const report = [];

for (const c of CLIPS) {
  const input = path.join(SRC, c.src);
  const trim = c.trim ? ["-ss", String(c.trim[0]), "-to", String(c.trim[1])] : [];
  const vf = `setpts=PTS/${c.speed},fps=24,scale=${WIDTH}:-2:flags=lanczos,format=yuv420p`;
  const tmp = { mp4: path.join(OUT, `.tmp-${c.slug}.mp4`), webm: path.join(OUT, `.tmp-${c.slug}.webm`) };

  ff([...trim, "-i", input, "-an", "-map_metadata", "-1", "-vf", vf,
    "-c:v", "libx264", "-profile:v", "high", "-preset", "slow", "-crf", "28",
    "-maxrate", "420k", "-bufsize", "840k", "-movflags", "+faststart", tmp.mp4]);
  ff([...trim, "-i", input, "-an", "-map_metadata", "-1", "-vf", vf,
    "-c:v", "libvpx-vp9", "-crf", "38", "-b:v", "330k", "-row-mt", "1", "-deadline", "good", "-cpu-used", "2", tmp.webm]);

  /* The hash covers both encodes, so either changing busts the cache. */
  const h = createHash("sha1").update(readFileSync(tmp.mp4)).update(readFileSync(tmp.webm)).digest("hex").slice(0, 8);
  const stem = `team-${c.slug}-${h}`;
  for (const f of readdirSync(OUT)) {
    if (f.startsWith(`team-${c.slug}-`) && !f.startsWith(stem)) rmSync(path.join(OUT, f));
  }
  renameSync(tmp.mp4, path.join(OUT, `${stem}.mp4`));
  renameSync(tmp.webm, path.join(OUT, `${stem}.webm`));
  stems[c.slug] = stem;

  /* The poster is taken from the source at full size, then goes through the
     normal image ladder like any other photograph. */
  const at = (c.trim ? c.trim[0] : 0) + c.posterAt;
  ff(["-ss", String(at), "-i", input, "-frames:v", "1", "-map_metadata", "-1", path.join(GEN, `${c.posterId}.png`)]);

  const kb = (f) => (statSync(path.join(OUT, f)).size / 1024).toFixed(0);
  report.push(`${stem}  mp4 ${kb(`${stem}.mp4`)}KB  webm ${kb(`${stem}.webm`)}KB`);
}

writeFileSync(
  path.join(ROOT, "src/media/clips.generated.ts"),
  `/* Written by scripts/images/build-team-clips.mjs. Do not edit by hand. */\n` +
  `export const TEAM_CLIPS = ${JSON.stringify(stems, null, 2)} as const;\n\n` +
  `export type TeamClip = keyof typeof TEAM_CLIPS;\n`,
  "utf8",
);
console.log(report.join("\n"));
