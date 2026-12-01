import { expect, test } from "@playwright/test";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { cvFiles } from "../lib/content/profile";

const pdfPath = (lang: "en" | "sv") => path.join("public", cvFiles[lang]!);

test.describe("CV files", () => {
  for (const lang of ["en", "sv"] as const) {
    test(`${lang} CV is a valid two-page PDF of reasonable size`, () => {
      expect(cvFiles[lang], `${lang} CV not configured`).toBe(`/cv/rebin-youssef-cv-${lang}.pdf`);
      const buf = fs.readFileSync(pdfPath(lang));
      expect(buf.subarray(0, 5).toString("latin1")).toBe("%PDF-");
      expect(buf.subarray(-1024).toString("latin1")).toContain("%%EOF");
      expect(buf.length).toBeGreaterThan(20_000);
      expect(buf.length).toBeLessThan(1_000_000);
      const pages = buf.toString("latin1").match(/\/Type\s*\/Page(?!s)/g) ?? [];
      expect(pages.length).toBe(2);
      // No scripts or embedded files in a public document.
      expect(buf.includes("/JavaScript")).toBe(false);
      expect(buf.includes("/EmbeddedFile")).toBe(false);
    });

    test(`${lang} CV is served as application/pdf`, async ({ request }) => {
      const res = await request.get(cvFiles[lang]!);
      expect(res.status()).toBe(200);
      expect(res.headers()["content-type"]).toContain("application/pdf");
    });
  }
});

test.describe("CV privacy", () => {
  /**
   * SHA-256 of the sanitised public CVs as verified on 30 Nov 2026 by the
   * privacy QA (cv-qa.py in the review folder, outside this repo): no phone
   * number or driving licence in text, metadata or streams; four approved
   * links; two pages; refreshed project selection. Replacing a PDF requires
   * re-running that QA and updating these hashes deliberately.
   */
  const verified: Record<string, string> = {
    "rebin-youssef-cv-en.pdf": "cf6af42873475c84887a1936b4eda3b0ad07b9c7e2b809ae2109e7c98382ccd7",
    "rebin-youssef-cv-sv.pdf": "563ddf85089e07f9bf5d984c5d1f447f8b4464f3f3f79b378641b55d44b560ad",
  };

  test("public/cv holds exactly the two verified, sanitised PDFs", () => {
    expect(fs.readdirSync("public/cv").sort()).toEqual(Object.keys(verified).sort());
    for (const [file, hash] of Object.entries(verified)) {
      const buf = fs.readFileSync(path.join("public/cv", file));
      expect(createHash("sha256").update(buf).digest("hex"), `${file} changed without re-running the privacy QA`).toBe(hash);
    }
  });

  test("the PDFs carry no phone link, author or licence wording in their metadata", () => {
    for (const lang of ["en", "sv"] as const) {
      // Object dictionaries only (info dictionary, link annotations); compressed streams are covered by the hash pin.
      const dicts = fs.readFileSync(pdfPath(lang)).toString("latin1").replace(/stream[\s\S]*?endstream/g, "");
      expect(dicts).not.toContain("tel:");
      expect(dicts).not.toMatch(/\/Author\s*\((?!\))/);
      expect(dicts).not.toMatch(/k(ö|\\366|o)rkort|licen[cs]e/i);
      expect(dicts).toMatch(/\/Title \(Rebin Youssef (-|\\055) CV\)/);
    }
  });
});

test.describe("CV links follow the page language", () => {
  for (const [route, lang, name] of [
    ["/", "en", "Download CV (PDF, English)"],
    ["/sv", "sv", "Ladda ner CV (PDF, svenska)"],
  ] as const) {
    test(`hero and header on ${route} link the ${lang} PDF`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(route);
      const header = page.getByRole("banner").getByRole("link", { name });
      await expect(header).toHaveAttribute("href", `/cv/rebin-youssef-cv-${lang}.pdf`);
      await expect(header).toHaveAttribute("download", "");
      const hero = page.locator("#main section").first().getByRole("link", { name });
      await expect(hero).toHaveAttribute("href", `/cv/rebin-youssef-cv-${lang}.pdf`);
      // Every CV link on the page is a plain anchor to a file that exists.
      for (const a of await page.locator('a[href^="/cv/"]').all()) {
        const href = (await a.getAttribute("href"))!;
        expect(fs.existsSync(path.join("public", href)), href).toBe(true);
      }
    });
  }

  test("the contact band offers the page language first and labels the other", async ({ page }) => {
    await page.goto("/sv/contact");
    const links = page.locator('#contact a[href^="/cv/"]');
    await expect(links).toHaveCount(2);
    await expect(links.nth(0)).toHaveAttribute("href", "/cv/rebin-youssef-cv-sv.pdf");
    await expect(links.nth(1)).toHaveAttribute("href", "/cv/rebin-youssef-cv-en.pdf");
    await expect(links.nth(1)).toHaveAttribute("lang", "en");
  });

  test("the mobile menu has the CV in the page language", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/sv/experience");
    await page.getByRole("button", { name: "Meny" }).click();
    const dialog = page.getByRole("dialog", { name: "Webbplatsmeny" });
    const cv = dialog.getByRole("link", { name: "Ladda ner CV (PDF, svenska)" });
    await expect(cv).toBeVisible();
    await expect(cv).toHaveAttribute("href", "/cv/rebin-youssef-cv-sv.pdf");
  });

  test("CV links are reachable by keyboard with a visible focus ring", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/experience");
    const link = page.locator("#experience").getByRole("link", { name: "Download CV (PDF, English)" });
    await link.focus();
    await expect(link).toBeFocused();
    const outline = await link.evaluate((el) => getComputedStyle(el).outlineStyle);
    expect(outline).not.toBe("none");
  });

  test("pages never preload or prefetch the PDFs", async ({ page }) => {
    const pdfRequests: string[] = [];
    page.on("request", (r) => {
      if (r.url().endsWith(".pdf")) pdfRequests.push(r.url());
    });
    for (const route of ["/", "/sv", "/experience", "/contact"]) {
      await page.goto(route);
      await page.waitForLoadState("networkidle");
      await expect(page.locator('link[href$=".pdf"]')).toHaveCount(0);
    }
    expect(pdfRequests).toEqual([]);
  });
});
