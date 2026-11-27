import { expect, test } from "@playwright/test";

test.describe("Create order", () => {
  test("loads Playwright homepage and checks title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Playwright/);
  });

  test("navigates to Docs from homepage", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Get started" }).click();
    await expect(page.getByRole("heading", { name: "Installation" })).toBeVisible();
  });
});

test.describe("Keyword search", () => {
  test("verifies search button is present", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: /Search/i })).toBeVisible();
  });
});
