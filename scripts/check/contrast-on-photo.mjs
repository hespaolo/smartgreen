/* Measure text-on-photography contrast on the RENDERED page.
 *
 * The asset-level solver in scripts/images/ works on the master. The browser
 * paints a cover-crop whose visible region changes with the viewport, and
 * paints the scrim gradient over it. Only the rendered page can settle the
 * question, which is why this check is the authoritative one.
 *
 * Method, per element marked data-on-photo:
 *   1. take its bounding box
 *   2. hide the text itself, leaving the photo and the scrim underneath
 *   3. screenshot that exact region
 *   4. compare the text colour against EVERY sampled ground pixel and keep
 *      the worst
 * Hiding the text and sampling the ground is what makes this exact rather
 * than an approximation.
 *
 * Threshold follows WCAG 1.4.3 as mapped in docs/principi.md §8: 3:1 for large
 * text (24px+, or 18.66px+ bold), 4.5:1 for everything else. The 12px tracked
 * uppercase eyebrow is the strict case and is tested first. */
import { chromium } from "playwright";
import sharp from "sharp";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const WIDTHS = [390, 1440];
const ROUTES = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ["/", "/en"];

const lin = (c) => { const s = c / 255; return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); };
const relLum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const contrast = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const parseRgb = (s) => (s.match(/\d+(\.\d+)?/g) ?? []).slice(0, 3).map(Number);

const failures = [];
const browser = await chromium.launch();

for (const width of WIDTHS) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
  for (const route of ROUTES) {
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    /* networkidle can resolve before the AVIF has decoded and painted, which
       would sample a blank ground and report a meaningless 1.00:1. Wait for
       every image to be decoded and for the webfonts to land. */
    await page.evaluate(async () => {
      await document.fonts.ready;
      /* Each wait is raced against a timeout: a lazy image below the fold
         may legitimately never load, and blocking on it would hang. */
      const settle = (img) =>
        Promise.race([
          img.complete && img.naturalWidth > 0
            ? img.decode().catch(() => {})
            : new Promise((res) => { img.onload = img.onerror = res; }),
          new Promise((res) => setTimeout(res, 3000)),
        ]);
      await Promise.all([...document.images].map(settle));
    });
    await page.waitForTimeout(150);

    const targets = await page.$$eval("[data-on-photo]", (els) =>
      els.map((el, i) => {
        const cs = getComputedStyle(el);
        const size = parseFloat(cs.fontSize);
        const weight = parseInt(cs.fontWeight, 10) || 400;
        const large = size >= 24 || (size >= 18.66 && weight >= 700);
        el.setAttribute("data-cop", String(i));
        return { i, id: el.id || el.className, color: cs.color, size, large };
      }),
    );

    for (const t of targets) {
      const sel = `[data-cop="${t.i}"]`;
      /* Scroll it into the viewport first: the clip is viewport relative, and
         an element below the fold clips to nothing. */
      await page.locator(sel).scrollIntoViewIfNeeded();
      /* A lazy image may only start loading once it is scrolled into view. */
      await page.evaluate(async () => {
        await Promise.all([...document.images]
          .filter((i) => i.complete && i.naturalWidth > 0)
          .map((i) => i.decode().catch(() => {})));
      });
      await page.waitForTimeout(200);
      const box = await page.locator(sel).boundingBox();
      if (!box || box.width < 2 || box.height < 2) continue;
      const vp = page.viewportSize();
      const clip = {
        x: Math.max(0, Math.round(box.x)),
        y: Math.max(0, Math.round(box.y)),
        width: Math.min(Math.round(box.width), vp.width - Math.max(0, Math.round(box.x))),
        height: Math.min(Math.round(box.height), vp.height - Math.max(0, Math.round(box.y))),
      };
      if (clip.width < 2 || clip.height < 2) continue;

      await page.locator(sel).evaluate((el) => { el.style.visibility = "hidden"; });
      const shot = await page.screenshot({ clip });
      await page.locator(sel).evaluate((el) => { el.style.visibility = ""; });

      const { data, info } = await sharp(shot).removeAlpha().raw().toBuffer({ resolveWithObject: true });
      const [r, g, b] = parseRgb(t.color);
      const textLum = relLum(r, g, b);

      let worst = Infinity;
      for (let o = 0; o < data.length; o += info.channels) {
        const c = contrast(textLum, relLum(data[o], data[o + 1], data[o + 2]));
        if (c < worst) worst = c;
      }

      if (process.env.COP_DEBUG && worst < 2) {
        await sharp(shot).toFile(`/tmp/cop-${route.replace(/\W/g, "_")}-${width}-${t.i}.png`);
        console.log(`    debug: color=${t.color} textLum=${textLum.toFixed(3)} clip=${JSON.stringify(clip)} px=${info.width}x${info.height}`);
      }
      const target = t.large ? 3 : 4.5;
      const line = `${route} @${width}  ${t.id}  ${t.size.toFixed(0)}px  ${worst.toFixed(2)}:1 / ${target}:1`;
      if (worst < target) { failures.push(line); console.log("FAIL  " + line); }
      else console.log("ok    " + line);
    }
  }
  await page.close();
}

await browser.close();
if (failures.length) {
  console.error(`\n${failures.length} text-on-photo contrast failure(s).`);
  process.exit(1);
}
console.log("\nAll text over photography clears its WCAG threshold.");
