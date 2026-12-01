import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { about, aiWorkflow, cvFiles, cvPublication, education, hero, timeline, wordingApprovals } from "../lib/content/profile";

/**
 * Fails until every personal statement is confirmed by Rebin and public
 * distribution of the CV PDFs is approved. Run with `npm run check:release`
 * before publishing.
 */
test("no provisional personal content remains", () => {
  const open: string[] = [];
  if (hero.availability.provisional) open.push(`Hero availability: ${hero.availability.note}`);
  if (aiWorkflow.provisional) open.push(`AI workflow note: ${aiWorkflow.note}`);
  if (about.lead.provisional) open.push(`About lead: ${about.lead.note}`);
  if (about.paragraphsProvisional) open.push("About paragraphs: approve the rewritten narrative.");
  if (about.taught.provisional) open.push(`About: ${about.taught.note}`);
  for (const t of timeline) if (t.provisional) open.push(`Timeline "${t.org.en}": ${t.note}`);
  for (const e of education) if (e.provisional) open.push(`Education "${e.title.en}": ${e.note}`);
  for (const [key, w] of Object.entries(wordingApprovals)) if (!w.approved) open.push(`${key}: ${w.note}`);
  expect(open, `\nProvisional items:\n- ${open.join("\n- ")}\n`).toEqual([]);
});

test("both CV PDFs exist and their public distribution is approved", () => {
  expect(cvFiles.en, "English CV PDF missing").toBeTruthy();
  expect(cvFiles.sv, "Swedish CV PDF missing").toBeTruthy();
  for (const file of [cvFiles.en, cvFiles.sv]) expect(fs.existsSync(path.join("public", file!)), file!).toBe(true);
  expect(cvPublication.publicationApproved, cvPublication.note).toBe(true);
});
