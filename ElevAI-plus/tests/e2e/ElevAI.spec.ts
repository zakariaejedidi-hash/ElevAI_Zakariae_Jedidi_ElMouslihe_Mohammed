
import { test, expect } from "@playwright/test";

test("Dashboard visible", async ({ page }) => {
  await page.goto("http://localhost:5173");
  await expect(page.locator("text=Dashboard")).toBeVisible();
});
