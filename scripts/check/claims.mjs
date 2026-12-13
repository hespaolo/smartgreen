/* A quantified claim cannot ship without its basis, and a comparative claim
   cannot ship without a stated baseline. docs/principi.md §6. */
import { readFileSync } from "node:fs";
import { globSync } from "node:fs";

const src = readFileSync("src/content/claims.ts", "utf8");
const pending = [...src.matchAll(/id:\s*"([^"]+)"[\s\S]*?status:\s*"pending-baseline"/g)].map((m) => m[1]);

let failed = false;

/* No shipped view may render a pending claim. */
for (const file of globSync("src/{views,sections}/**/*.tsx")) {
  const body = readFileSync(file, "utf8");
  for (const id of pending) {
    if (body.includes(id)) {
      console.error(`${file} renders claim "${id}", which is status pending-baseline.`);
      failed = true;
    }
  }
}

/* Any published comparative must carry a basis. */
const COMPARATIVE = /\b(meno|pi[uù]|riduce|riduzione|rispetto|less|more|reduces?|reduction|versus|vs)\b/i;
for (const m of src.matchAll(/\{\s*\n\s*id:\s*"([^"]+)"([\s\S]*?)\n  \},/g)) {
  const [, id, body] = m;
  if (!body.includes('status: "published"')) continue;
  const label = body.match(/label:\s*\{([\s\S]*?)\}/)?.[1] ?? "";
  if (COMPARATIVE.test(label) && /basis:\s*null/.test(body)) {
    console.error(`claim "${id}" is comparative and has no basis. It cannot be published.`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log(`claims: ${pending.length} pending and unrendered, published comparatives all carry a basis`);
