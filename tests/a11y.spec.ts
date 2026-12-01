import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { allLocalizedPaths, retiredPaths } from "./routes";

for (const theme of ["light", "dark"] as const) {
  test.describe(`axe (${theme})`, () => {
    test.use({ colorScheme: theme });
    for (const path of theme === "light" ? [...allLocalizedPaths, ...retiredPaths] : allLocalizedPaths) {
      test(path, async ({ page }) => {
        await page.goto(path);
        // Trigger every reveal so nothing is measured mid-animation.
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 700) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 15));
          }
        });
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        const summary = results.violations.map(
          (v) => `${v.id} (${v.impact}): ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`,
        );
        expect(summary, summary.join("\n")).toEqual([]);
      });
    }
  });
}
