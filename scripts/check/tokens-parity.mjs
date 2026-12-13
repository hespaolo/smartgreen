/* The silent failure mode of any scoped theme is an alias the scope forgets to
   redefine: the component keeps rendering, it just renders the parent brand's
   colour on the sub-brand's ground. This fails the build instead. */
import { readFileSync } from "node:fs";

const css = readFileSync("src/styles/tokens/colors.css", "utf8");
const PREFIXES = /^--(surface|text|border|brand|state|scrim)-/;

function aliasesIn(block) {
  const set = new Set();
  for (const m of block.matchAll(/(--[a-z0-9-]+)\s*:/g)) {
    if (PREFIXES.test(m[1])) set.add(m[1]);
  }
  return set;
}

/* The second :root block holds the semantic aliases. */
const rootBlocks = [...css.matchAll(/:root\s*\{([\s\S]*?)\n\}/g)].map((m) => m[1]);
const root = new Set();
for (const b of rootBlocks) for (const a of aliasesIn(b)) root.add(a);
root.add("--scrim-alpha");

let failed = false;
for (const unit of ["greenspace", "terra"]) {
  const block = css.match(new RegExp(`\\[data-brand="${unit}"\\]\\s*\\{([\\s\\S]*?)\\n\\}`))?.[1] ?? "";
  const scope = aliasesIn(block);
  const missing = [...root].filter((a) => !scope.has(a));
  if (missing.length) {
    console.error(`[data-brand="${unit}"] does not redefine ${missing.length} semantic alias(es):`);
    for (const m of missing) console.error(`  ${m}`);
    failed = true;
  }
}
if (failed) process.exit(1);
console.log(`tokens: greenspace and terra scopes redefine all ${root.size} semantic aliases`);
