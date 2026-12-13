import { test, expect } from "@playwright/test";
import { ROUTES, navItems, type RouteId } from "../../src/i18n/routes";
import { PAGES, open, watchErrors, usesMenu } from "./helpers";

/* Every page opens, carries its language, one title and one h1, and runs
   without script errors. */
for (const p of PAGES) {
  test(`page opens: ${p.path}`, async ({ page }) => {
    const errors = watchErrors(page);
    await open(page, p.path);
    await expect(page.locator("html")).toHaveAttribute("lang", p.locale);
    await expect(page).toHaveTitle(/\S/);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main#main")).toBeVisible();
    expect(errors, "no script errors").toEqual([]);
  });
}

/* The header takes you everywhere it lists, and marks where you are. On a
   phone that goes through the menu. */
for (const locale of ["it", "en"] as const) {
  test(`header navigation (${locale})`, async ({ page }) => {
    await open(page, ROUTES.home[locale]);
    for (const id of navItems as RouteId[]) {
      const target = ROUTES[id][locale];
      if (usesMenu(page)) {
        await page.locator("#nav-mobile-toggle").click();
        await page.locator(`#nav-mobile-${id}`).click();
      } else {
        await page.locator(`#nav-${id}`).click();
      }
      await expect(page).toHaveURL(new RegExp(`${target}$`));
      await expect(page.locator("h1")).toBeVisible();
      if (!usesMenu(page)) await expect(page.locator(`#nav-${id}`)).toHaveAttribute("aria-current", "page");
    }
  });
}

test("language toggle keeps the page", async ({ page }) => {
  await open(page, ROUTES.serre.it);
  await page.getByRole("link", { name: "EN", exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp(`${ROUTES.serre.en}$`));
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByRole("link", { name: "IT", exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp(`${ROUTES.serre.it}$`));
});

test("browser back and forward", async ({ page }) => {
  await open(page, ROUTES.serre.it);
  await page.locator("#btn-90-serra-terra-1").click();
  await expect(page).toHaveURL(/\/serre\/terra-1$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/serre$/);
  await expect(page.locator("#btn-90-serra-terra-1")).toBeVisible();
  await page.goForward();
  await expect(page).toHaveURL(/\/serre\/terra-1$/);
});

/* No internal link on the site leads to a missing page. One pass per
   project is enough, so the phone project skips it. */
test("every internal link resolves", async ({ page, request }, info) => {
  test.skip(info.project.name !== "desktop", "same links on every viewport");
  const seen = new Set<string>();
  for (const p of PAGES) {
    await open(page, p.path);
    const hrefs = await page.$$eval("a[href^='/']", (as) => as.map((a) => a.getAttribute("href")!.split("#")[0]!.split("?")[0]!));
    hrefs.forEach((h) => seen.add(h || "/"));
  }
  const broken: string[] = [];
  for (const h of seen) {
    const r = await request.get(h);
    if (r.status() >= 400) broken.push(`${h} -> ${r.status()}`);
  }
  expect(broken, `checked ${seen.size} links`).toEqual([]);
});

/* For now this is Next's default 404, without the site's header: the test
   only asks that a missing page answers 404 and says so. */
test("unknown address answers 404", async ({ page }) => {
  const res = await page.goto("/questa-pagina-non-esiste");
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1")).toContainText("404");
});
