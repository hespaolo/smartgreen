/* Parse the prerendered HTML: every page emits exactly two alternates plus a
   canonical, all absolute, and the set is reciprocal. This is a direct test of
   the "no return tags" failure that unsynchronised sets produce. */
import { readFileSync, existsSync } from "node:fs";

/* Derived from the route map on every run. A checked in list went stale the
   moment a route was added, and a check that silently covers fewer pages than
   it thinks is worse than no check. */
const src = readFileSync("src/i18n/routes.ts", "utf8");
const routes = [];
for (const m of src.matchAll(/^\s{2}(\w+):\s*\{\s*it:\s*"([^"]+)",\s*en:\s*"([^"]+)"/gm)) {
  const [, id, it, en] = m;
  /* The prerendered HTML of the last next build; out/ only exists after a static export. */
  const f = (pth) => (process.env.HTML_DIR ?? ".next/server/app") + (pth === "/" ? "/index.html" : pth + ".html");
  routes.push({ id, path: it, file: f(it) }, { id, path: en, file: f(en) });
}
let failed = false;
const seen = {};

for (const { id, path, file } of routes) {
  if (!existsSync(file)) { console.error(`no prerendered html at ${file}`); failed = true; continue; }
  const html = readFileSync(file, "utf8");
  const canon = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
  /* One case-insensitive pass: React emits hrefLang, the HTML spec says
     hreflang, and matching both separately would double-count the same tag. */
  const alts = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi)];

  if (canon.length !== 1) { console.error(`${path}: ${canon.length} canonical tags, expected 1`); failed = true; }
  if (alts.length !== 2) { console.error(`${path}: ${alts.length} alternates, expected 2`); failed = true; }
  for (const [, , href] of alts) {
    if (!/^https?:\/\//.test(href)) { console.error(`${path}: relative alternate ${href}`); failed = true; }
  }
  if (alts.some(([, lang]) => lang === "x-default")) {
    console.error(`${path}: emits x-default, which docs/principi.md §9 says to omit`); failed = true;
  }
  const self = alts.find(([, , href]) => href === canon[0]);
  if (!self) { console.error(`${path}: canonical ${canon[0]} is not among its own alternates`); failed = true; }
  seen[`${id}:${path}`] = alts.map(([, l, h]) => `${l}=${h}`).sort().join(" ");
}

/* Reciprocity: the two locales of one route must emit the identical set. */
const byId = {};
for (const k of Object.keys(seen)) {
  const [id] = k.split(":");
  (byId[id] ??= []).push(seen[k]);
}
for (const [id, sets] of Object.entries(byId)) {
  if (new Set(sets).size !== 1) {
    console.error(`${id}: the two locales emit different alternate sets, so the pair is not reciprocal`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log(`hreflang: ${routes.length} pages, 2 reciprocal alternates and 1 self canonical each, all absolute`);
