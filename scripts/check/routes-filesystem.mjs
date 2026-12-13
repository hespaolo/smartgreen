/* The one failure mode of explicit route files is drift between the file tree
   and the route map. This closes it: every page.tsx must map to a route, and
   every route must have a page.tsx. */
import { globSync } from "node:fs";
import { readFileSync } from "node:fs";

const src = readFileSync("src/i18n/routes.ts", "utf8");
const expected = new Set();
for (const m of src.matchAll(/\b(it|en):\s*"([^"]+)"/g)) expected.add(m[2]);

const files = globSync("src/app/**/page.tsx");
const found = new Set(
  files.map((f) =>
    "/" + f
      .replace(/^src\/app\//, "")
      .replace(/\/page\.tsx$/, "")
      .replace(/\([^)]*\)\/?/g, "")
      .replace(/\/$/, ""),
  ).map((p) => (p === "/" ? "/" : p)),
);

const missing = [...expected].filter((r) => !found.has(r));
const extra = [...found].filter((r) => !expected.has(r));
for (const r of missing) console.error(`missing page.tsx for route ${r}`);
for (const r of extra) console.error(`page.tsx at ${r} is not in the route map`);
if (missing.length || extra.length) process.exit(1);
console.log(`routes: ${expected.size} routes, ${found.size} pages, bijection holds`);
