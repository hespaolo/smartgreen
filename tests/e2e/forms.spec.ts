import { test, expect } from "@playwright/test";
import { ROUTES } from "../../src/i18n/routes";
import { open } from "./helpers";
import it from "../../src/i18n/messages/it.json";

const F = "#frm-71-modulo";
const fld = (n: string) => `#fld-71-modulo-${n}`;

test.beforeEach(async ({ page }) => {
  /* Never reach Formspree from a test: answer as it would on success. */
  await page.route("https://formspree.io/**", (r) => r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }));
  await open(page, `${ROUTES.unisciti.it}#modulo`);
});

test("empty send is stopped, errors are announced, focus goes to the first", async ({ page }) => {
  await page.locator(`${F} button[type=submit]`).click();
  await expect(page.locator(`${F} [role=alert]`).first()).toBeVisible();
  await expect(page.locator(`${F} [aria-invalid=true]`).first()).toBeFocused();
  await expect(page.locator(fld("nome"))).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByText(it.form.required).first()).toBeVisible();
});

test("fields take typing, and a wrong email is caught", async ({ page }) => {
  await page.locator(fld("nome")).fill("Ada Lovelace");
  await page.locator(fld("email")).fill("ada-at-example");
  await page.locator(fld("corso")).fill("Ingegneria informatica");
  await page.locator(fld("messaggio")).fill("Vorrei entrare nel team.");
  await expect(page.locator(fld("nome"))).toHaveValue("Ada Lovelace");
  await expect(page.locator(fld("messaggio"))).toHaveValue("Vorrei entrare nel team.");
  await page.locator(`${F} button[type=submit]`).click();
  await expect(page.getByText(it.form.invalidEmail)).toBeVisible();
  await expect(page.locator(fld("email"))).toBeFocused();
});

test("the choice swaps the fields it controls", async ({ page }) => {
  await expect(page.locator(fld("corso"))).toBeVisible();
  /* Picked by its role and name, the way a screen reader reaches it. */
  await page.getByRole("radio", { name: it.pages.unisciti.form.typeOptions.progetto }).check();
  await expect(page.locator(fld("organizzazione"))).toBeVisible();
  await expect(page.locator(fld("corso"))).toHaveCount(0);
});

test("a complete form sends, or says sending is not on yet", async ({ page }) => {
  await page.locator(fld("nome")).fill("Ada Lovelace");
  await page.locator(fld("email")).fill("ada@example.com");
  await page.locator(fld("corso")).fill("Ingegneria informatica");
  await page.locator(fld("messaggio")).fill("Vorrei entrare nel team.");
  await page.locator(`label:has(${fld("consenso")})`).click();
  await expect(page.locator(fld("consenso"))).toBeChecked();
  await page.locator(`${F} button[type=submit]`).click();
  await expect(page.getByText(it.form.sentTitle).or(page.getByText(it.form.notConfigured))).toBeVisible();
  await expect(page.locator(`${F} [role=alert]`)).toHaveCount(0);
});

test("the form works from the keyboard alone", async ({ page }) => {
  await page.locator(fld("nome")).focus();
  await page.keyboard.type("Ada");
  await page.keyboard.press("Tab");
  await expect(page.locator(fld("email"))).toBeFocused();
  await page.keyboard.type("ada@example.com");
  await expect(page.locator(fld("email"))).toHaveValue("ada@example.com");
});
