/* tsc already guarantees the two locale files have identical keys. These are
   the things types cannot see. */
import { readFileSync, globSync } from "node:fs";

/* The copy is one JSON file per language. The checks below read the raw text
   rather than the parsed object, because what matters here is the glyph a
   reader ends up seeing, escapes included. */
const it = readFileSync("src/i18n/messages/it.json", "utf8");
const en = readFileSync("src/i18n/messages/en.json", "utf8");

let failed = false;
const fail = (msg) => { console.error(msg); failed = true; };

/* 1. Em dashes and en dashes. The global writing convention bans them
      outright in website copy. Components are scanned too, not just the locale
      files: a literal glyph typed into a .tsx is just as visible to a reader,
      and that is exactly how one slipped in as a placeholder. */
const sources = [["it", it], ["en", en]];
for (const f of globSync("src/{views,sections,design-system}/**/*.tsx")) {
  sources.push([f.replace("src/", ""), readFileSync(f, "utf8")]);
}
for (const [name, body] of sources) {
  for (const m of body.matchAll(/^.*[—–].*$/gm)) {
    fail(`${name}: em or en dash in copy -> ${m[0].trim().slice(0, 90)}`);
  }
}

/* 1b. The same dashes written as a source escape. "\\u2014" in a .tsx
      renders as an em dash to the reader, so it is banned in the same breath. */
for (const [name, body] of sources) {
  for (const esc of ["\\u2014", "\\u2013"]) {
    if (body.includes(esc)) fail(`${name}: dash written as the escape ${esc}`);
  }
}

/* 2. Recital 9 generic environmental claims, in headings and statements.
      Prohibited unless the trader holds a qualifying certification. */
/* "green" is on the Recital 9 list, but it is also half the brand name, so
      the brand name is excluded by lookbehind rather than by dropping the word. */
const RECITAL9 = /\b(eco-?friendly|ecologic[oa]|amico dell'ambiente|climate friendly|carbon neutral|a impatto zero|biodegradabile)\b|(?<!smart\s)\bgreen(?!space)\b/i;
for (const [name, body] of [["it", it], ["en", en]]) {
  for (const m of body.matchAll(/^\s*"(statement|heading|lead|title)":\s*"([^"]+)"/gm)) {
    if (RECITAL9.test(m[2])) fail(`${name}: generic environmental claim in a ${m[1]} -> "${m[2]}"`);
  }
}

/* 3. Canonical strings must be byte-identical across locales: they are
      translated only with sign-off. */
/* docs/principi.md §4: payoff, key visual, purpose, vision and mission are
      canonical. They stay Italian in both locales until the client signs off a
      translation, so they are expected to match byte for byte. */
const CANON = [
  "Agritech & vertical farming",
  "Nutriamo talenti, sfamiamo il futuro",
  "Il futuro a misura di Natura",
  "Il punto di riferimento del Polito per il settore primario",
  "Informare menti e creare prototipi all'avanguardia",
];
for (const c of CANON) {
  if (!it.includes(c)) fail(`canonical string missing from it.json -> "${c}"`);
  if (!en.includes(c)) fail(`canonical string missing from en.json (it stays Italian until sign-off) -> "${c}"`);
}

/* 4. Untranslated values: identical strings in both locales that are not
      canonical and not a proper noun. */
const values = (body) => [...body.matchAll(/:\s*"([^"]{12,})"/g)].map((m) => m[1]);
const itVals = new Set(values(it));
const shared = values(en).filter((v) => itVals.has(v));
const ALLOWED = new Set([...CANON, "SmartGreen", "SmartGreen Space", "SmartGreen Terra", "Terra", "NFT", "Astro-Tuber", "Politecnico di Torino", "Raspberry Pi"]);
for (const v of shared) {
  if (ALLOWED.has(v)) continue;
  if (v.startsWith("TODO_CLIENT")) continue;
  fail(`untranslated: the same string appears in both locales -> "${v.slice(0, 70)}"`);
}

if (failed) process.exit(1);
console.log("i18n: no dashes, no generic claims, canonical strings intact, nothing untranslated");
