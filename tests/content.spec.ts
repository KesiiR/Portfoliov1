import { expect, test } from "@playwright/test";
import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { allProjectsIncludingUnpublished, projects, retiredProjects } from "../lib/content/projects";
import { evidence } from "../lib/content/evidence";
import { about, cvFiles, education, spokenLanguages, timeline } from "../lib/content/profile";
import { skillGroups } from "../lib/content/skills";
import { allScreenshots, shot } from "../lib/content/screenshots";
import { approvedSlugs } from "./routes";

test.describe("content integrity", () => {
  test("the listed portfolio is exactly the nine approved projects", () => {
    expect(projects.map((p) => p.slug).sort()).toEqual([...approvedSlugs].sort());
    expect(projects.filter((p) => p.tier === "flagship").map((p) => p.slug)).toEqual(["practify", "routinekit", "vowenora"]);
    expect(projects.filter((p) => p.tier === "showcase").map((p) => p.slug)).toEqual(["autopilot-reels"]);
  });

  test("every listed project has a real cover image", () => {
    for (const p of projects) {
      const cover = shot(p.cover, "en");
      expect(cover, `${p.slug} needs a cover screenshot`).toBeTruthy();
      expect(fs.existsSync(path.join("public", cover!.src))).toBe(true);
    }
  });

  test("every referenced screenshot resolves in both languages with alt text", () => {
    for (const p of projects) {
      for (const ref of [p.cover, p.hero?.desktop, p.hero?.mobile, ...(p.hero?.phones ?? []), ...p.gallery]) {
        if (!ref) continue;
        for (const locale of ["en", "sv"] as const) {
          const s = shot(ref, locale);
          expect(s, `${p.slug}: ${JSON.stringify(ref.id)} (${locale})`).toBeTruthy();
          expect(s!.alt[locale].length, `${s!.id} alt (${locale})`).toBeGreaterThan(10);
        }
      }
    }
  });

  test("every published image file is registered, and every registered image exists", () => {
    const files = fs
      .readdirSync("public/images/projects", { recursive: true, withFileTypes: true })
      .filter((d) => d.isFile())
      .map((d) => `/${path.relative("public", path.join(d.parentPath, d.name)).replace(/\\/g, "/")}`);
    const registered = new Set(Object.values(allScreenshots).map((s) => s.src));
    for (const f of files) expect(registered.has(f), `unregistered public image ${f}`).toBe(true);
    for (const s of registered) expect(fs.existsSync(path.join("public", s)), s).toBe(true);
  });

  test("no retired project has published images", () => {
    for (const p of retiredProjects) {
      expect(fs.existsSync(path.join("public/images/projects", p.slug)), p.slug).toBe(false);
      expect(Object.keys(allScreenshots).some((id) => id.startsWith(`${p.slug}/`)), p.slug).toBe(false);
    }
  });

  test("bilingual fields are filled in both languages", () => {
    for (const p of projects) {
      for (const field of [p.status, p.card, p.lead, p.timeline, p.role, p.caseStudy.problem, p.caseStudy.solution, p.caseStudy.contribution]) {
        expect(field.en.trim().length, `${p.slug} en`).toBeGreaterThan(0);
        expect(field.sv.trim().length, `${p.slug} sv`).toBeGreaterThan(0);
      }
    }
  });

  test("evidence lines only link to listed projects", () => {
    const slugs = new Set(projects.map((p) => p.slug));
    for (const group of evidence) for (const item of group.items) for (const slug of item.projects) expect(slugs.has(slug), slug).toBe(true);
  });

  test("CV links only point at files that exist", () => {
    for (const file of Object.values(cvFiles)) if (file) expect(fs.existsSync(path.join("public", file)), file).toBe(true);
  });

  test("skill groups only link to listed projects", () => {
    const slugs = new Set(projects.map((p) => p.slug));
    for (const g of skillGroups) for (const slug of g.projects) expect(slugs.has(slug), `${g.title.en}: ${slug}`).toBe(true);
  });

  test("the timeline holds exactly the roles from the CV", () => {
    const roles = timeline.flatMap((e) => e.roles.map((r) => `${e.org.en} | ${r.title.en} | ${r.period.en}`));
    expect(roles).toEqual([
      "IDi Profiling, Stockholm | Full-Stack Developer — Consultant | Jun 2026 – present",
      "IDi Profiling, Stockholm | Frontend & Full-Stack Developer Intern | Jan – Jun 2026",
      "Independent, Sweden | Full-Stack Developer — Independent Projects | Apr 2022 – present",
      "Greativ Innovation Group AB | Full-Stack Developer — Part-Time Consultant | May 2019 – Sep 2020",
      "Trygga unga-enheten, Eskilstuna kommun | Youth Worker & Youth Recreation Leader | Jan 2019 – Jul 2024",
    ]);
    // Roles that are not in the CV must not come back.
    const all = JSON.stringify({ timeline, about });
    for (const old of ["Meby", "Stenhammarsskolan", "Ärsta", "Klostergatan", "before I wrote production code"]) expect(all).not.toContain(old);
  });

  test("education is the CV's diploma, never translated into an academic degree", () => {
    expect(education).toHaveLength(1);
    expect(education[0].title.sv).toContain("Yrkeshögskoleexamen");
    expect(education[0].title.en).toContain("Higher Vocational Education Diploma");
    expect(JSON.stringify(education)).not.toMatch(/bachelor|master|degree|kandidat/i);
    expect(spokenLanguages.map((l) => l.name.en)).toEqual(["Swedish", "English", "Assyrian"]);
  });

  test("contribution wording stays factual and free of process statistics", () => {
    for (const p of projects) {
      const text = `${p.role.en} ${p.role.sv} ${p.caseStudy.contribution.en} ${p.caseStudy.contribution.sv}`;
      // No AI co-author counts, commit statistics or internal agent-role details.
      expect(text, p.slug).not.toMatch(/co-?author|\d+\s*(\/|of|av)\s*\d+\s*commits|agent ?rol/i);
      // Vowenora's handoff authorship is unconfirmed: nothing may attribute it.
      expect(text, p.slug).not.toMatch(/my (written )?(engineering )?handoff|min (skrivna )?(tekniska )?överlämning/i);
    }
    const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
    // Claims removed after verification must not return.
    expect(bySlug["checkin"].stack.join(" ")).not.toMatch(/TypeScript/);
    expect(JSON.stringify(bySlug["aura-budget"])).not.toMatch(/AI coach|AI-coach|offline support|offlinestöd/i);
    expect(JSON.stringify(bySlug["practify"])).not.toMatch(/used by students|används av studenter/i);
  });

  test("unverified projects stay out of the site", () => {
    const slugs = allProjectsIncludingUnpublished.map((p) => p.slug);
    for (const s of ["plotzi-films", "klang", "storyforge", "visionxi"]) expect(slugs).not.toContain(s);
  });

  test("slugs are unique", () => {
    const slugs = allProjectsIncludingUnpublished.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

test.describe("privacy", () => {
  /**
   * SHA-256 prefixes of identifiers that must never be published (the wedding
   * couple, private channel names, infrastructure). Stored as hashes so this
   * test never publishes the names it protects. Matched against every 1–4
   * word n-gram of every tracked text file.
   */
  const bannedHashes = new Set([
    "6ba40ff50b6b81c1", "7449e1b7491bddd7", "444b1677691668ec", "2d8a84d95ea4aa4c", "a3863271e4fec242",
    "dd6de8e5628ca61b", "070e9a7f9e4fc0c3", "d4286baabfa486da", "16e12c5f08e85d29", "ec6f049478046f72",
    "52c6e33fa4e0b612", "01c4b21d4658a6ce", "b89bb6a8156f49b2", "951581dd764b8406", "a95c4bbc09f03534",
  ]);
  const hash = (s: string) => createHash("sha256").update(s).digest("hex").slice(0, 16);

  test("no tracked file contains private identifiers", () => {
    const files = execSync("git ls-files", { encoding: "utf8" })
      .split(/\r?\n/)
      .filter((f) => f && !/\.(png|webp|ico|ttf|woff2?|pdf)$/.test(f) && f !== "package-lock.json");
    const hits: string[] = [];
    for (const f of files) {
      const words = fs.readFileSync(f, "utf8").toLowerCase().match(/[a-z0-9._-]+/g) ?? [];
      const grams = new Set<string>();
      for (let i = 0; i < words.length; i++) {
        for (const part of words[i].split(/[-_.]/)) grams.add(part);
        for (let n = 1; n <= 4 && i + n <= words.length; n++) grams.add(words.slice(i, i + n).join(" "));
      }
      for (const g of grams) if (bannedHashes.has(hash(g))) hits.push(`${f} (${hash(g)})`);
    }
    expect(hits, "private identifiers found").toEqual([]);
  });

  test("published images carry no embedded metadata", () => {
    for (const s of Object.values(allScreenshots)) {
      const buf = fs.readFileSync(path.join("public", s.src));
      // WebP stores metadata in "EXIF" / "XMP " RIFF chunks.
      expect(buf.includes("EXIF") || buf.includes("XMP "), s.src).toBe(false);
    }
  });
});
