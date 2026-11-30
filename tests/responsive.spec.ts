import { expect, test } from "@playwright/test";

const widths = [320, 375, 390, 414, 768, 834, 1024, 1280, 1440, 1920];
const pages = ["/", "/projects", "/projects/practify", "/projects/zenbu", "/sv", "/sv/projects/routinekit", "/experience", "/sv/experience", "/about", "/sv/about"];

for (const theme of ["light", "dark"] as const) {
  for (const width of widths) {
    test(`no horizontal overflow at ${width}px (${theme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.setViewportSize({ width, height: 900 });
      for (const path of pages) {
        await page.goto(path);
        const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
        expect(scrollWidth, `${path} at ${width}px`).toBeLessThanOrEqual(width);
      }
    });
  }
}

test("header controls on mobile are at least 40px tall", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  for (const el of await page.locator("header a, header button").all()) {
    if (!(await el.isVisible())) continue;
    const box = await el.boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(40);
  }
});

for (const route of ["/projects", "/sv/projects"]) {
  test(`featured project cards share rows at desktop widths (${route})`, async ({ page }) => {
    for (const width of [1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const cards = await page.locator("section[aria-labelledby=featured] ol > li").evaluateAll((lis) =>
        lis.map((li) => {
          const top = (el: Element | null) => Math.round(el!.getBoundingClientRect().top);
          const well = li.querySelector(".card-well")!;
          const ps = li.querySelectorAll(":scope > p");
          return {
            well: [top(well), Math.round(well.getBoundingClientRect().height)],
            title: top(li.querySelector("h3")),
            desc: top(ps[0]),
            status: top(ps[ps.length - 1]),
            font: getComputedStyle(li.querySelector("h3")!).font,
          };
        }),
      );
      expect(cards).toHaveLength(3);
      for (const c of cards) expect(c, `${route} at ${width}px`).toEqual(cards[0]);
    }
  });
}
