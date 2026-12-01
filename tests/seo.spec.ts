import { expect, test } from "@playwright/test";
import { allLocalizedPaths, forbidden, legacyPaths, sv } from "./routes";

const HOST = "https://www.rebinyoussef.se";

test.describe("routes and SEO", () => {
  for (const path of allLocalizedPaths) {
    test(`renders ${path}`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      const isSv = path === "/sv" || path.startsWith("/sv/");
      await expect(page.locator("html")).toHaveAttribute("lang", isSv ? "sv" : "en");
      await expect(page.locator("h1")).toHaveCount(1);

      // Next.js normalises the root to the bare origin; both forms are the same URL.
      const norm = (u: string | null) => (u ?? "").replace(/\/$/, "");
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(norm(canonical)).toBe(norm(`${HOST}${path === "/" ? "" : path}`));
      const en = isSv ? (path === "/sv" ? "/" : path.slice(3)) : path;
      await expect(page.locator('link[rel="alternate"][hreflang="sv"]')).toHaveAttribute("href", `${HOST}${sv(en)}`);
      expect(norm(await page.locator('link[rel="alternate"][hreflang="en"]').getAttribute("href"))).toBe(norm(`${HOST}${en === "/" ? "" : en}`));
      await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveCount(1);
      const ogUrl = await page.locator('meta[property="og:url"]').getAttribute("content");
      expect(ogUrl?.startsWith(HOST)).toBe(true);
      await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);

      const text = await page.locator("body").innerText();
      expect(text).not.toMatch(forbidden);
    });
  }

  test("every pre-V2 URL that is still in the portfolio resolves", async ({ request }) => {
    for (const path of legacyPaths) expect((await request.get(path)).status(), path).toBe(200);
  });

  test("unknown URLs return 404", async ({ request }) => {
    expect((await request.get("/this-does-not-exist")).status()).toBe(404);
    expect((await request.get("/projects/plotzi-films")).status()).toBe(404);
    expect((await request.get("/sv/projects/zenbu")).status()).toBe(404);
    expect((await request.get("/sv/projects/klang")).status()).toBe(404);
  });

  test("sitemap uses the www host and lists both languages", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    expect(xml).not.toContain("https://rebinyoussef.se");
    expect(xml).toContain(`${HOST}/sv/projects/practify`);
    expect(xml).toContain('hreflang="sv"');
  });

  test("robots points at the www sitemap", async ({ request }) => {
    expect(await (await request.get("/robots.txt")).text()).toContain(`Sitemap: ${HOST}/sitemap.xml`);
  });

  test("icons and manifest are served", async ({ request }) => {
    for (const p of ["/icon.svg", "/apple-icon.png", "/manifest.webmanifest"]) expect((await request.get(p)).status(), p).toBe(200);
  });
});
