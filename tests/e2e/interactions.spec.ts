import { test, expect } from "@playwright/test";
import { ROUTES } from "../../src/i18n/routes";
import { PAGES, open, usesMenu } from "./helpers";
import it from "../../src/i18n/messages/it.json";

/* Every button and link a reader can see can actually be pressed: not zero
   sized and not covered by something else. A trial click runs all of
   Playwright's actionability checks without firing the click. Controls that
   are disabled on purpose (a carousel arrow at its end) are left out. */
for (const p of PAGES.filter((x) => x.locale === "it")) {
  test(`controls are pressable: ${p.path}`, async ({ page }) => {
    test.setTimeout(90_000);
    /* Reduced motion stops the 3D auto rotation, so its labels hold still. */
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, p.path);
    /* On the 3D page, wait until the loader has gone and the labels are out. */
    if (await page.locator("#m3d-loading").count()) {
      await expect(page.locator("#m3d-loading")).toHaveAttribute("data-state", "done", { timeout: 30_000 });
      await expect(page.locator("#m3d-loading")).toBeHidden();
    }
    const controls = page.locator("main :is(a[href], button, [role=button], [role=tab], summary, input:not([type=hidden]), select, textarea):not([disabled]):visible");
    const n = await controls.count();
    const stuck: string[] = [];
    for (let i = 0; i < n; i++) {
      const c = controls.nth(i);
      /* An input the honeypot hides, or a radio drawn over by its label, is pressed through its label. */
      if (await c.evaluate((el) => el.getAttribute("aria-hidden") === "true" || el.closest("[aria-hidden=true]") !== null)) continue;
      const viaLabel = await c.evaluate((el) => el instanceof HTMLInputElement && ["radio", "checkbox"].includes(el.type));
      try {
        await c.click({ trial: true, timeout: 3000, force: viaLabel });
      } catch {
        stuck.push(await c.evaluate((el) => el.id || el.outerHTML.slice(0, 90)));
      }
    }
    expect(stuck, `${n} controls checked`).toEqual([]);
  });
}

test("mobile menu opens and closes with Escape", async ({ page }) => {
  test.skip(!usesMenu(page), "the menu only exists below 1024px");
  await open(page, "/");
  const toggle = page.locator("#nav-mobile-toggle");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#nav-mobile-sheet")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#nav-mobile-sheet")).toBeHidden();
});

test("logo returns home", async ({ page }) => {
  await open(page, ROUTES.storia.it);
  await page.locator("#sec-header a[href='/']").first().click();
  await expect(page).toHaveURL(/\/$/);
});

/* The greenhouse: pick it, the 3D loads, the three zoom levels switch, a
   label takes the camera there, and the small link goes back. */
test("greenhouse 3D page", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, ROUTES.serre.it);
  await page.locator("#btn-90-serra-terra-1").click();
  await expect(page).toHaveURL(/\/serre\/terra-1$/);
  await expect(page.locator("#m3d-progress")).toHaveAttribute("role", "progressbar");
  await expect(page.locator("#m3d-loading")).toHaveAttribute("data-state", "done", { timeout: 30_000 });

  for (const m of ["sezione", "dentro", "esterno"]) {
    await page.locator(`#m3d-m-${m}`).click();
    await expect(page.locator(`#m3d-m-${m}`)).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#grp-96-modulo-viste [aria-pressed=true]")).toHaveCount(1);
  }

  /* Back on the outside view, a label for an outside part. */
  const tag = page.getByRole("button", { name: it.pages.serre.module3d.labels.serbatoio, exact: true });
  await expect(tag).toBeVisible();
  /* The camera glides to the view: wait until the label stands still. */
  let last = "";
  await expect.poll(async () => {
    const b = await tag.boundingBox();
    const now = b ? `${Math.round(b.x)},${Math.round(b.y)}` : "";
    const still = now !== "" && now === last;
    last = now;
    return still;
  }, { intervals: [250] }).toBe(true);
  await tag.click();
  await expect(tag).toHaveClass(/\bsel\b/);

  await page.locator("#btn-96-serre").click();
  await expect(page).toHaveURL(/\/serre$/);
});

test("the 3D canvas takes drag and wheel without errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await open(page, ROUTES.serraTerra1.it);
  await expect(page.locator("#m3d-loading")).toHaveAttribute("data-state", "done", { timeout: 30_000 });
  const box = (await page.locator("#m3d-c").boundingBox())!;
  const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
  await page.mouse.move(cx, cy);
  await page.mouse.down();
  await page.mouse.move(cx + 120, cy + 30, { steps: 8 });
  await page.mouse.up();
  await page.mouse.wheel(0, -300);
  expect(errors).toEqual([]);
});
