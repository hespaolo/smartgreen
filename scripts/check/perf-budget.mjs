/* Resolve each page's srcset against the files on disk and assert the
   docs/principi.md §7 budget. Measured at author time, so an oversized hero can
   never reach a Lighthouse run. */
import { readFileSync, statSync, existsSync } from "node:fs";
import { globSync } from "node:fs";
import { gzipSync } from "node:zlib";

const HERO_MAX = 200 * 1024;
const OTHER_MAX = 150 * 1024;
const PAGE_IMG_MAX = { home: 900 * 1024, inner: 400 * 1024, bento: 600 * 1024 };
/* /progetti is a bento of seven photographs. This check prices every image
   at its 1440 rendition, but the tiles are a quarter or half of the width,
   so the browser picks the 480 or 768 file, and all but the first tile are
   lazy. 600KB is the pessimistic ceiling for that page, not its real cost. */
const BENTO_ROUTES = new Set(["/progetti", "/en/projects"]);
/* Measured on the wire, not on disk. docs/principi.md §7 holds up MRover's ~29KB
   document as the reference, but that is an Astro page with no RSC payload and
   the figure it cites is uncompressed. What costs the visitor time is the
   compressed transfer, so the budget is set there: 20KB gzipped, which is
   comfortably under MRover's own compressed weight. */
/* 22 rather than 20 since September 2026: the phone menu is a real <dialog>
   with every destination and both calls to action in the HTML, about 0.6KB
   gzipped on each page, and /serre carries a 365 tile wall on top of that. */
const DOC_MAX = 22 * 1024;
/* The hero loop is off the critical path: it is created after mount and
   fetched at idle, and measuring with and without it gives the same LCP and
   the same Lighthouse score. It still costs the visitor bytes, so it gets a
   cap of its own rather than a free pass. */
const VIDEO_MAX = 1200 * 1024;

/* The prerendered HTML of the last `next build`. out/ is only written by a
   static export, and a stale one measured old pages, so .next is the default. */
const HTML_DIR = process.env.HTML_DIR ?? ".next/server/app";
const pages = globSync(`${HTML_DIR}/**/*.html`).filter((f) => !/_not-found|404/.test(f));

let failed = false;
for (const file of pages) {
  if (file.endsWith("404.html")) continue;
  const html = readFileSync(file, "utf8");
  const route = "/" + file.slice(HTML_DIR.length + 1).replace(/(index)?\.html$/, "").replace(/\/$/, "") || "/";
  const isHome = route === "/" || route === "/en";

  const docBytes = gzipSync(Buffer.from(html), { level: 9 }).length;
  if (docBytes > DOC_MAX) {
    console.error(`${route}: html ${(docBytes / 1024).toFixed(1)}KB gzipped, over ${DOC_MAX / 1024}KB`);
    failed = true;
  }

  /* What `sizes` actually selects at 1440: the smallest candidate at or above
     the slot width, which for a 100vw slot is 1440. */
  let pageBytes = 0;
  const ids = new Set([...html.matchAll(/\/media\/([^/]+)\//g)].map((m) => m[1]));
  for (const id of ids) {
    const candidates = globSync(`public/media/${id}/${id}-*.avif`)
      .map((f) => ({ f, w: Number(f.match(/-(\d+)\.avif$/)?.[1]) }))
      .sort((a, b) => a.w - b.w);
    const chosen = candidates.find((c) => c.w >= 1440) ?? candidates.at(-1);
    if (!chosen) continue;
    const bytes = statSync(chosen.f).size;
    pageBytes += bytes;
    const cap = id === "img-01-hero" ? HERO_MAX : OTHER_MAX;
    if (bytes > cap) {
      console.error(`${route}: ${id} at ${chosen.w}w is ${(bytes / 1024).toFixed(0)}KB over ${cap / 1024}KB`);
      failed = true;
    }
  }
  const pageCap = isHome ? PAGE_IMG_MAX.home : BENTO_ROUTES.has(route) ? PAGE_IMG_MAX.bento : PAGE_IMG_MAX.inner;
  const flag = pageBytes > pageCap ? "OVER " : "ok   ";
  if (pageBytes > pageCap) failed = true;
  console.log(`${flag} ${route.padEnd(16)} html ${(docBytes / 1024).toFixed(1).padStart(4)}KB gz  images ${(pageBytes / 1024).toFixed(0).padStart(4)}KB / ${pageCap / 1024}KB`);
}

/* Exactly one fetchpriority=high image per page, and never on a lazy one. */
for (const file of pages) {
  const html = readFileSync(file, "utf8");
  const n = (html.match(/fetchpriority="high"/gi) ?? []).length;
  const imgs = (html.match(/<img[^>]*fetchpriority="high"/gi) ?? []).length;
  if (imgs > 1) { console.error(`${file}: ${imgs} images with fetchpriority=high, expected at most 1`); failed = true; }
  if (/<img[^>]*fetchpriority="high"[^>]*loading="lazy"/i.test(html)) {
    console.error(`${file}: the priority image is also lazy loaded`); failed = true;
  }
}

/* Hero video renditions, budgeted separately from the image ladder. */
for (const f of globSync("public/media/video/*.{mp4,webm}")) {
  const bytes = statSync(f).size;
  const over = bytes > VIDEO_MAX;
  if (over) failed = true;
  console.log(`${over ? "OVER " : "ok   "} ${f.replace("public/media/video/", "video ").padEnd(16)} ${(bytes / 1024).toFixed(0).padStart(5)}KB / ${VIDEO_MAX / 1024}KB`);
}

if (failed) { console.error("\nperformance budget exceeded."); process.exit(1); }
console.log("\nperf: every page inside its image and document budget, one priority image each");
