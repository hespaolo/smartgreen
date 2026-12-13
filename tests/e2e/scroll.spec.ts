import { test, expect, type Page } from "@playwright/test";
import { ROUTES } from "../../src/i18n/routes";
import { PAGES, open, usesMenu } from "./helpers";

const scrollY = (page: Page) => page.evaluate(() => window.scrollY);
const maxScroll = (page: Page) => page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);

/* Long pages scroll with the wheel and with the keyboard, reach the footer,
   and the header stays reachable on the way down. */
const LONG = PAGES.filter((p) => p.locale === "it" && !["serraTerra1"].includes(p.id));
for (const p of LONG) {
  test(`scrolls to the end: ${p.path}`, async ({ page }) => {
    await open(page, p.path);
    const max = await maxScroll(page);
    test.skip(max < 50, "page fits the screen");

    await page.mouse.move(200, 400);
    await page.mouse.wheel(0, 600);
    await expect.poll(() => scrollY(page), { message: "wheel moves the page" }).toBeGreaterThan(100);

    /* Wait for the smooth scroll to land before the next key. */
    await page.keyboard.press("End");
    await expect.poll(() => scrollY(page), { message: "End reaches the bottom" }).toBeGreaterThanOrEqual(max - 2);
    await expect(page.locator("#sec-footer")).toBeInViewport();

    await page.keyboard.press("Home");
    await expect.poll(() => scrollY(page), { message: "Home returns to the top" }).toBeLessThan(10);
  });
}

test("desktop header stays on screen while scrolling", async ({ page }) => {
  test.skip(usesMenu(page), "sticky by request at desktop only");
  await open(page, ROUTES.storia.it);
  await page.mouse.move(200, 400);
  await page.mouse.wheel(0, 1500);
  await expect.poll(() => scrollY(page)).toBeGreaterThan(500);
  await expect(page.locator("#sec-header")).toBeInViewport();
});

test("anchor links scroll to their target", async ({ page }) => {
  await open(page, `${ROUTES.unisciti.it}#modulo`);
  await expect(page.locator("#modulo")).toBeInViewport();
});

/* The greenhouse page is the model, full screen: the page itself does not
   scroll, the wheel zooms the model instead, and there is no footer. */
test("greenhouse page does not scroll", async ({ page }) => {
  await open(page, ROUTES.serraTerra1.it);
  await expect(page.locator("#m3d-loading")).toHaveAttribute("data-state", "done", { timeout: 30_000 });
  expect(await maxScroll(page)).toBeLessThanOrEqual(1);
  await expect(page.locator("#sec-footer")).toBeHidden();
  const box = (await page.locator("#m3d-c").boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.wheel(0, 500);
  expect(await scrollY(page)).toBe(0);
});
