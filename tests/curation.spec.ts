import { expect, test } from "@playwright/test";
import { allLocalizedPaths, approvedSlugs, excludedTitles, retiredPaths, sv } from "./routes";

const HOST = "https://www.rebinyoussef.se";

test.describe("curated project selection", () => {
  for (const path of ["/", "/projects", "/sv", "/sv/projects"]) {
    test(`${path} lists only approved projects`, async ({ page }) => {
      await page.goto(path);
      const text = await page.locator("main").innerText();
      for (const title of excludedTitles) expect(text, `${title} on ${path}`).not.toContain(title);
      const links = await page.locator('main a[href*="/projects/"]').evaluateAll((els) =>
        els.map((a) => new URL((a as HTMLAnchorElement).href).pathname.replace(/^\/sv/, "").replace(/^\/projects\//, "")),
      );
      for (const slug of new Set(links)) expect(approvedSlugs, `link to ${slug} on ${path}`).toContain(slug);
    });
  }

  test("the projects page has no archive section and nine projects in the grid", async ({ page }) => {
    await page.goto("/projects");
    await expect(page.getByRole("heading", { name: /archive/i })).toHaveCount(0);
    await expect(page.locator("#all-projects > [data-project]")).toHaveCount(approvedSlugs.length);
  });

  test("next-project links stay inside the approved selection", async ({ page }) => {
    for (const slug of approvedSlugs) {
      await page.goto(`/projects/${slug}`);
      const next = await page.locator('section[aria-labelledby="next"] a[href^="/projects/"]').first().getAttribute("href");
      expect(approvedSlugs).toContain(next!.replace("/projects/", ""));
    }
  });
});

test.describe("retired project URLs (pending the retirement decision)", () => {
  for (const path of retiredPaths) {
    test(`${path} stays reachable, unlisted and noindex`, async ({ page, request }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      await expect(page.locator('link[rel="alternate"][hreflang="sv"]')).toHaveCount(0);
      await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
      await expect(page.locator("main img")).toHaveCount(0);
      expect((await request.get(sv(path))).status()).toBe(404);
    });
  }

  test("retired URLs are not in the sitemap", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const path of retiredPaths) expect(xml).not.toContain(`${HOST}${path}<`);
    for (const slug of approvedSlugs) expect(xml).toContain(`${HOST}/projects/${slug}`);
  });
});

test.describe("links and images", () => {
  test("every internal link and image on every page resolves", async ({ page, request }) => {
    const links = new Set<string>();
    const images = new Set<string>();
    for (const path of allLocalizedPaths) {
      await page.goto(path);
      for (const href of await page.locator("a[href]").evaluateAll((els) => els.map((a) => a.getAttribute("href")!))) {
        if (href.startsWith("/") && !href.startsWith("//")) links.add(href.split("#")[0] || "/");
      }
      for (const src of await page.locator("img").evaluateAll((els) => els.map((i) => (i as HTMLImageElement).currentSrc || (i as HTMLImageElement).src))) {
        images.add(new URL(src).pathname + new URL(src).search);
      }
      const broken = await page.locator("img").evaluateAll((els) =>
        els.filter((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth === 0 && (i as HTMLImageElement).loading !== "lazy").map((i) => (i as HTMLImageElement).src),
      );
      expect(broken, `broken images on ${path}`).toEqual([]);
    }
    for (const link of links) expect((await request.get(link)).status(), link).toBe(200);
    for (const img of images) expect((await request.get(img)).status(), img).toBe(200);
  });

  test("no portrait, avatar or photo placeholder anywhere", async ({ page }) => {
    for (const path of ["/", "/about", "/sv", "/sv/about"]) {
      await page.goto(path);
      const alts = await page.locator("img").evaluateAll((els) => els.map((i) => (i as HTMLImageElement).alt.toLowerCase()));
      for (const alt of alts) expect(alt).not.toMatch(/portrait|headshot|avatar of|profile (photo|picture)|porträtt/);
      await expect(page.locator('[aria-label*="Portrait" i]')).toHaveCount(0);
    }
  });
});
