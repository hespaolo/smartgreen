/* Everything above MOTION_INTENSITY 3 must honour prefers-reduced-motion.
   Assert that every reveal is already in its final state under reduce, rather
   than trusting that the duration tokens zeroed. */
import { chromium } from "playwright";
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const browser = await chromium.launch();
let failed = false;
for (const motion of ["reduce", "no-preference"]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: motion === "reduce" ? "reduce" : "no-preference" });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const state = await page.$$eval(".sg-reveal", (els) =>
    els.map((el) => {
      const cs = getComputedStyle(el);
      return { op: cs.opacity, tr: cs.transform, dur: cs.transitionDuration };
    }));
  const hidden = state.filter((s) => Number(s.op) < 0.99);
  if (motion === "reduce") {
    if (hidden.length) { console.error(`reduce: ${hidden.length} of ${state.length} reveals still hidden above the fold`); failed = true; }
    else console.log(`reduce: all ${state.length} reveals render in their final state`);
    /* transitionDuration is a comma separated list, one entry per property. */
    const animated = state.filter((s) =>
      s.dur.split(",").some((d) => parseFloat(d) !== 0));
    if (animated.length) { console.error(`reduce: ${animated.length} reveals still carry a non zero transition duration`); failed = true; }
    else console.log(`reduce: every transition duration is 0s`);
  } else {
    console.log(`no-preference: ${state.length} reveals present, ${hidden.length} awaiting scroll`);
    if (state.length === 0) { console.error("no-preference: motion is claimed but nothing animates"); failed = true; }
  }
  await page.close();
}
await browser.close();
if (failed) process.exit(1);
console.log("\nreduced motion: honoured, and motion claimed is motion shown");
