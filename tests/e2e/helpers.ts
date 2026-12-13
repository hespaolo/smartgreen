import { expect, test, type Page } from "@playwright/test";
import { ROUTES, LOCALES } from "../../src/i18n/routes";

/* Every page on the site, both languages, straight from the route map: a
   page added there is tested without touching this file. */
export const PAGES = Object.entries(ROUTES).flatMap(([id, r]) =>
  LOCALES.map((locale) => ({ id, locale, path: r[locale] as string })));

/* Collects uncaught errors and console errors while a test runs. A video a
   headless browser refuses to autoplay is not the page's fault. */
export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const t = m.text();
    if (/play\(\)|NotAllowedError|NotSupportedError/i.test(t)) return;
    errors.push(t);
  });
  return errors;
}

/* Opens a page as if arriving from another page of the site: the home splash
   only plays on an outside arrival (RootShell's SPLASH_GATE), and it would
   cover the page for 1.5s. */
export async function open(page: Page, path: string) {
  const base = String(test.info().project.use.baseURL);
  const res = await page.goto(path, { waitUntil: "load", referer: `${base}/` });
  expect(res?.status(), `${path} answers`).toBeLessThan(400);
  return res;
}

/* The header swaps to the menu button below 1024px. */
export const usesMenu = (page: Page) => (page.viewportSize()?.width ?? 1440) < 1024;
