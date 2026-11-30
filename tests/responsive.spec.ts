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

for (const route of ["/", "/sv"]) {
  test(`capability grid shares rows across columns (${route})`, async ({ page }) => {
    for (const [width, columns] of [[1440, 4], [1024, 4], [834, 2]] as const) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const groups = await page.locator("section[aria-labelledby=ev] [data-ev-group]").evaluateAll((gs) =>
        gs.map((g) => {
          const top = (el: Element) => el.getBoundingClientRect().top;
          return {
            left: g.getBoundingClientRect().left,
            width: g.getBoundingClientRect().width,
            heading: top(g.querySelector("h3")!),
            rows: [...g.querySelectorAll("h4")].map((h4) => {
              const ps = h4.parentElement!.querySelectorAll("p");
              return [top(h4.parentElement!), top(h4), top(ps[0]), top(ps[ps.length - 1])];
            }),
          };
        }),
      );
      expect(groups).toHaveLength(4);
      // Groups that share a grid row must align every boundary within 1px.
      for (let band = 0; band < groups.length; band += columns) {
        const row = groups.slice(band, band + columns);
        for (const g of row) {
          expect(Math.abs(g.width - row[0].width), `${route} ${width}px width`).toBeLessThanOrEqual(1);
          expect(Math.abs(g.heading - row[0].heading), `${route} ${width}px heading`).toBeLessThanOrEqual(1);
          g.rows.forEach((r, i) => r.forEach((v, j) => expect(Math.abs(v - row[0].rows[i][j]), `${route} ${width}px item ${i} part ${j}`).toBeLessThanOrEqual(1)));
        }
      }
    }
  });
}

test("capability grid keeps group-by-group reading order", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const order = await page.locator("section[aria-labelledby=ev] :is(h3, h4)").allTextContents();
  expect(order.slice(0, 5)).toEqual(["Development", "Frontend", "Backend", "Full-stack", "Mobile"]);
  expect(order[5]).toBe("Data & Security");
});
