import { expect, test } from "@playwright/test";

test.describe("Edit order", () => {
  test("checks API link is visible", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "API", exact: true })).toBeVisible();
  });
});

test.describe("Order summary report", () => {
  test("checks footer copyright text", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("footer")).toContainText("Microsoft");
  });
});
