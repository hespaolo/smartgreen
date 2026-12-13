import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { ROUTES } from "../../src/i18n/routes";
import { PAGES, open } from "./helpers";

/* Every page against WCAG 2.1 A and AA with axe. Serious and critical
   findings fail the commit; the rest are printed. */
for (const p of PAGES) {
  test(`axe: ${p.path}`, async ({ page }) => {
    await open(page, p.path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    const blocking = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    const report = (vs: typeof results.violations) =>
      vs.map((v) => `${v.impact} ${v.id}: ${v.help} -> ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
    const minor = results.violations.filter((v) => !blocking.includes(v));
    if (minor.length) console.log(`${p.path}\n  ${report(minor).join("\n  ")}`);
    expect(report(blocking)).toEqual([]);
  });
}

/* What a screen reader needs on every page: the landmarks, a skip link that
   works, headings in order, and a name on every image and control. */
for (const p of PAGES.filter((x) => x.locale === "it")) {
  test(`screen reader structure: ${p.path}`, async ({ page }) => {
    await open(page, p.path);
    await expect(page.getByRole("banner")).toHaveCount(1);
    await expect(page.getByRole("main")).toHaveCount(1);
    /* Navigation: the header list, or on a phone the menu button that opens it. */
    await expect(page.getByRole("navigation").or(page.locator("#nav-mobile-toggle")).first()).toBeAttached();

    const levels = await page.$$eval("main :is(h1,h2,h3,h4,h5,h6)", (hs) => hs.map((h) => Number(h.tagName[1])));
    expect(levels[0], "the first heading is the h1").toBe(1);
    levels.forEach((l, i) => { if (i) expect(l - levels[i - 1]!, `no skipped level at heading ${i + 1}`).toBeLessThanOrEqual(1); });

    const noAlt = await page.$$eval("img:not([alt])", (is) => is.map((i) => i.getAttribute("src")));
    expect(noAlt, "every image has alt").toEqual([]);

    const unnamed = await page.$$eval("a[href], button", (els) =>
      els.filter((el) => {
        if (el.closest("[aria-hidden=true]")) return false;
        const name = (el.getAttribute("aria-label") || el.textContent || el.getAttribute("title") || "").trim();
        const labelledby = el.getAttribute("aria-labelledby");
        const imgAlt = [...el.querySelectorAll("img[alt]")].some((i) => i.getAttribute("alt"));
        return !name && !labelledby && !imgAlt;
      }).map((el) => el.id || el.outerHTML.slice(0, 80)));
    expect(unnamed, "every link and button has a name").toEqual([]);
  });
}

test("skip link moves focus to the content", async ({ page }) => {
  await open(page, ROUTES.storia.it);
  await page.keyboard.press("Tab");
  const skip = page.locator("a.skip");
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("3D page speaks: progress, canvas and zoom levels are labelled", async ({ page }) => {
  await open(page, ROUTES.serraTerra1.it);
  await expect(page.getByRole("progressbar", { name: /\S/ })).toBeAttached();
  await expect(page.locator("#m3d-c")).toHaveAttribute("aria-label", /\S/);
  const group = page.getByRole("group", { name: /\S/ });
  await expect(group.getByRole("button")).toHaveCount(3);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Terra 1");
});
