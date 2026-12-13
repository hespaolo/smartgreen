/* Measure the drawer, rather than assert it feels good.
 *
 * Screenshots cannot judge motion and neither can prose. What can be measured:
 * whether every frame lands, how large the per frame step is, whether the
 * spring overshoots the way its damping says it should, and how long it takes
 * to settle. */
import { chromium } from "playwright";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
await page.goto(BASE + "/", { waitUntil: "networkidle" });

/* Wait until the drawer is actually interactive. Measuring before hydration
   gives a silent zero, which reads as "no motion" rather than "not ready yet",
   and that is a flaky check rather than a failing one. */
await page.waitForFunction(() => {
  const b = document.querySelector(".mobile-nav button");
  return b && b.getAttribute("aria-controls") === "nav-drawer";
}, null, { timeout: 10000 });
for (let i = 0; i < 40; i++) {
  await page.click(".mobile-nav button");
  await page.waitForTimeout(80);
  const moved = await page.evaluate(() =>
    parseFloat(getComputedStyle(document.querySelector(".mobile-nav")).getPropertyValue("--p")) > 0);
  if (moved) {
    await page.click(".mobile-nav button");
    await page.waitForTimeout(600);
    break;
  }
  await page.waitForTimeout(120);
}

const sample = async (label, action) => {
  await page.evaluate(() => {
    /* A generation token, so a sampler left over from the previous run cannot
       keep writing into the next one's array. Two overlapping rAF loops were
       producing 56 frames where there should be 29, and then a reading of
       zero from the block after. */
    window.__gen = (window.__gen || 0) + 1;
    const gen = window.__gen;
    window.__s = [];
    const root = document.querySelector(".mobile-nav");
    const tick = (t) => {
      if (window.__gen !== gen) return;
      window.__s.push({ t, p: parseFloat(getComputedStyle(root).getPropertyValue("--p")) || 0 });
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  await action();
  await page.waitForTimeout(1200);
  const s = await page.evaluate(() => { window.__gen++; return window.__s; });

  const moving = s.filter((x, i) => i > 0 && Math.abs(x.p - s[i - 1].p) > 1e-4);
  if (!moving.length) {
    /* Silence here used to read as "no motion", which is indistinguishable
       from "the page had not hydrated yet". Fail instead of reporting zeros. */
    console.error(`${label}: NESSUN MOVIMENTO RILEVATO`);
    process.exitCode = 1;
    return;
  }
  const startIdx = s.indexOf(moving[0]);
  const endIdx = s.indexOf(moving[moving.length - 1]);
  const span = s.slice(startIdx, endIdx + 2);
  const dur = span[span.length - 1].t - span[0].t;
  const deltas = span.slice(1).map((x, i) => Math.abs(x.p - span[i].p));
  const gaps = span.slice(1).map((x, i) => x.t - span[i].t);
  const maxGap = Math.max(...gaps);
  const dropped = gaps.filter((g) => g > 24).length;
  const peak = Math.max(...span.map((x) => x.p));
  const overshoot = Math.max(0, peak - 1);

  console.log(
    `${label.padEnd(22)} ${span.length.toString().padStart(3)} frame in ${dur.toFixed(0).padStart(4)}ms` +
    `  passo max ${(Math.max(...deltas) * 100).toFixed(1).padStart(4)}%` +
    `  gap max ${maxGap.toFixed(1).padStart(5)}ms  frame persi ${dropped}` +
    `  overshoot ${(overshoot * 100).toFixed(1)}%`,
  );
};

await sample("apertura", async () => { await page.click(".mobile-nav button"); });
await sample("chiusura", async () => { await page.click(".mobile-nav button"); });

/* Interruption. A re-target that animates from the TARGET value instead of
   the live one produces a discontinuity: one frame steps far further than its
   neighbours. Fast motion is not a jump, so the test is whether the frame at
   the re-target is an outlier against the local per frame step, not whether
   the value moved a lot. */
/* Settle first: the drawer must be shut and still before the reversal test. */
await page.waitForFunction(() =>
  parseFloat(getComputedStyle(document.querySelector(".mobile-nav")).getPropertyValue("--p")) < 0.01,
  null, { timeout: 5000 });
await page.waitForTimeout(250);

await page.evaluate(() => {
  window.__gen = (window.__gen || 0) + 1;
  const gen = window.__gen;
  window.__s = [];
  const root = document.querySelector(".mobile-nav");
  const tick = (t) => {
    if (window.__gen !== gen) return;
    window.__s.push({ t, p: parseFloat(getComputedStyle(root).getPropertyValue("--p")) || 0 });
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});
await page.click(".mobile-nav button");          // start opening
await page.waitForTimeout(100);
await page.evaluate(() => { window.__mark = window.__s.length; });
await page.click(".mobile-nav button");          // reverse it mid flight
await page.waitForTimeout(900);

const r = await page.evaluate(() => {
  window.__gen++;
  const s = window.__s, mark = window.__mark;
  const d = s.slice(1).map((x, i) => Math.abs(x.p - s[i].p));
  const before = d.slice(Math.max(0, mark - 6), mark);
  const at = Math.max(...d.slice(mark, mark + 2));
  const med = before.slice().sort((a, b) => a - b)[Math.floor(before.length / 2)] ?? 0;
  return { at, med, peak: Math.max(...s.map((x) => x.p)) };
});
if (!(r.med > 0)) {
  console.error("inversione: nessun movimento campionato, la pagina non era pronta");
  process.exitCode = 1;
}
const ratio = r.med > 0 ? r.at / r.med : 0;
console.log(
  `inversione a meta corsa  passo al re-target ${(r.at * 100).toFixed(1)}% ` +
  `vs passo tipico ${(r.med * 100).toFixed(1)}%  ->  ${ratio.toFixed(2)}x  ` +
  `${ratio < 1.6 ? "(continuo, nessuno scatto)" : "(DISCONTINUITA)"}`,
);

await browser.close();
