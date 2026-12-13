/* Build a seamless hero loop from the generated growth timelapse.
 *
 * The clip (docs/image-ledger.md) runs from seedlings, a generated edit of the
 * team's photo growbox-piantine-01, to that real photo as its last frame.
 *
 * The naive approach, crossfading the end back into the start, does not work
 * for a GROWTH timelapse: the clip ends on full plants and starts on empty
 * channels, so the dissolve reads as the crop vanishing.
 *
 * So the clip is ROTATED instead. Pick a rotation point R where the frame
 * looks its best, and emit:
 *
 *     S[R .. D-F] + crossfade(S[D-F .. D], S[0 .. F]) + S[F .. R]
 *
 * Now the loop seam is S[R] meeting S[R], which is the same frame and
 * therefore mathematically seamless, no dissolve needed. The only real
 * discontinuity, the end of the source meeting its beginning, is buried in the
 * middle of the loop inside a slow dissolve, where it reads as one crop cycle
 * giving way to the next. Which is what a farm actually does.
 *
 * Frame 0 of the result is S[R], so the poster is the first frame by
 * construction and the still hands over to the video with no visible swap. */
import { execFileSync } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
/* One script, one loop per page. `node build-hero-video.mjs` builds the
   homepage loop; `node build-hero-video.mjs storia` builds the Storia one from
   storia-raw.mp4, with its own poster. */
const LOOPS = {
  hero:   { raw: "hero-raw.mp4",   poster: "img-01-hero.png" },
  storia: { raw: "storia-raw.mp4", poster: "img-sto-00-hero.png" },
  unisciti: { raw: "unisciti-raw.mp4", poster: "img-uni-00-hero.png" },
};
const NAME = process.argv[2] ?? "hero";
if (!LOOPS[NAME]) throw new Error(`loop sconosciuto: ${NAME}`);
const SRC = path.join(ROOT, "design-resources/generated/video", LOOPS[NAME].raw);
const OUT = path.join(ROOT, "public/media/video");
const POSTER = path.join(ROOT, "design-resources/generated", LOOPS[NAME].poster);

const SPEED = 1.35;  /* the growth reads a little brisker without becoming a gimmick */
const R = 8.0 / SPEED;   /* rotation point: late, where the plants look best */
const F = 2.0 / SPEED;   /* dissolve length over the source's own seam */

const ff = (args) => execFileSync("ffmpeg", ["-y", "-v", "error", ...args], { stdio: ["ignore", "pipe", "pipe"] });
const probe = (f, e) =>
  execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", e, "-of", "default=nw=1:nk=1", f])
    .toString().trim();

mkdirSync(OUT, { recursive: true });
const D = parseFloat(probe(SRC, "stream=duration")) / SPEED;

/* Retime first, then do all the trimming on the sped up timeline, so the
   rotation point and the dissolve stay where they were chosen. */
const filter =
  `[0:v]setpts=PTS/${SPEED}[s];` +
  `[s]split=4[s0][s1][s2][s3];` +
  `[s0]trim=${R}:${D - F},setpts=PTS-STARTPTS[a];` +
  `[s1]trim=${D - F}:${D},setpts=PTS-STARTPTS[tail];` +
  `[s2]trim=0:${F},setpts=PTS-STARTPTS[head];` +
  `[tail][head]blend=all_expr='A*(1-(T/${F}))+B*(T/${F})',setpts=PTS-STARTPTS[x];` +
  `[s3]trim=${F}:${R},setpts=PTS-STARTPTS[b];` +
  `[a][x][b]concat=n=3:v=1:a=0,format=yuv420p[v]`;

/* Two renditions. A phone never needs 1920 of a background layer. */
const RENDITIONS = [
  { name: `${NAME}-1280`, width: 1280, mp4: "820k", webm: "620k" },
  /* 1600 rather than 1920: this is a background layer behind a scrim, and a
     desktop hero is rarely painted wider than about 1440 CSS pixels. The extra
     320 columns cost real bytes and buy nothing visible. */
  { name: `${NAME}-1600`, width: 1600, mp4: "1150k", webm: "850k" },
];

const report = [];
for (const r of RENDITIONS) {
  const scaled = `${filter};[v]scale=${r.width}:-2:flags=lanczos[vs]`;

  /* H.264 first: it is hardware decoded on every phone in service, and a
     software decoded hero on an older device is exactly the stutter we are
     trying to avoid. */
  ff(["-i", SRC, "-filter_complex", scaled, "-map", "[vs]", "-an",
      "-c:v", "libx264", "-profile:v", "main", "-pix_fmt", "yuv420p",
      "-b:v", r.mp4, "-maxrate", r.mp4, "-bufsize", "2M",
      "-preset", "slow", "-g", "48",
      "-movflags", "+faststart",
      path.join(OUT, `${r.name}.mp4`)]);

  ff(["-i", SRC, "-filter_complex", scaled, "-map", "[vs]", "-an",
      /* Constrained quality: -b:v alone is a target libvpx overshoots badly on
         fine moving foliage (2.3MB for an 850k target). With -crf it becomes
         a ceiling. */
      "-c:v", "libvpx-vp9", "-crf", "34", "-b:v", r.webm, "-row-mt", "1",
      "-deadline", "good", "-cpu-used", "2",
      path.join(OUT, `${r.name}.webm`)]);

  const mp4 = statSync(path.join(OUT, `${r.name}.mp4`)).size;
  const webm = statSync(path.join(OUT, `${r.name}.webm`)).size;
  report.push(`  ${r.name}  mp4 ${(mp4 / 1024).toFixed(0)}KB  webm ${(webm / 1024).toFixed(0)}KB`);
}

/* The poster IS frame 0 of the loop, so the handover is invisible. */
ff(["-i", path.join(OUT, `${NAME}-1600.mp4`), "-vframes", "1", "-q:v", "1", POSTER]);

const outDur = parseFloat(probe(path.join(OUT, `${NAME}-1600.mp4`), "stream=duration"));
console.log(`sorgente ${(D * SPEED).toFixed(2)}s a ${SPEED}x = ${D.toFixed(2)}s  ->  loop ${outDur.toFixed(2)}s (rotazione ${R.toFixed(2)}s, dissolvenza ${F.toFixed(2)}s)`);
console.log(report.join("\n"));
console.log(`poster riscritto da frame 0: ${path.relative(ROOT, POSTER)}`);
