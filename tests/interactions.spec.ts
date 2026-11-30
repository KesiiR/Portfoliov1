import { expect, test } from "@playwright/test";

test("skip link is the first focusable element and targets main", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const focused = page.locator(":focus");
  await expect(focused).toHaveAttribute("href", "#main");
  await expect(focused).toBeVisible();
});

test("theme menu switches between light and dark by mouse and keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const button = page.getByRole("button", { name: /Theme:/ });
  await button.click();
  await page.getByRole("menuitemradio", { name: "Dark" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await button.click();
  await expect(page.getByRole("menu")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(button).toBeFocused();
  await button.click();
  await page.getByRole("menuitemradio", { name: "Light" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("language link opens the same page in Swedish and back", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/projects/practify");
  await page.getByRole("banner").getByRole("link", { name: "Visa sidan på svenska" }).first().click();
  await expect(page).toHaveURL(/\/sv\/projects\/practify$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "sv");
  await page.getByRole("banner").getByRole("link", { name: "View this page in English" }).first().click();
  await expect(page).toHaveURL(/\/projects\/practify$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("mobile menu opens as a dialog and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  const dialog = page.getByRole("dialog", { name: "Site menu" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("link", { name: "Projects" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("project filter narrows the grid and announces the count", async ({ page }) => {
  await page.goto("/projects");
  const total = await page.locator("#all-projects > [data-project]").count();
  const mobile = page.getByRole("button", { name: /^Mobile/ });
  await mobile.click();
  await expect(mobile).toHaveAttribute("aria-pressed", "true");
  const visible = await page.locator("#all-projects > [data-project]:not([hidden])").count();
  expect(visible).toBeGreaterThan(0);
  expect(visible).toBeLessThan(total);
  await expect(page.getByRole("status").filter({ hasText: "Showing" })).toContainText(String(visible));
});

test("image viewer opens, navigates with arrow keys and returns focus", async ({ page }) => {
  await page.goto("/projects/practify");
  const first = page.getByRole("button", { name: /^Open image/ }).first();
  await first.click();
  const dialog = page.locator("dialog.viewer");
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText(/Image 1 of/);
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText(/Image 2 of/);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(first).toBeFocused();
});

test("reduced motion: entrance and line animations show their final state", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.locator("h1").evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
  expect(await page.locator(".contour path").first().evaluate((el) => getComputedStyle(el).strokeDashoffset)).toBe("0px");
});

test("CV links only point at the two approved PDFs", async ({ page }) => {
  await page.goto("/");
  const hrefs = await page.locator('a[href^="/cv/"]').evaluateAll((els) => els.map((e) => e.getAttribute("href")));
  expect(hrefs.length).toBeGreaterThan(0);
  for (const h of hrefs) expect(["/cv/rebin-youssef-cv-en.pdf", "/cv/rebin-youssef-cv-sv.pdf"]).toContain(h);
});
