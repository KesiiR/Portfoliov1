import { expect, test } from "@playwright/test";
import { about, aiWorkflow, cvFiles, hero, timeline } from "../lib/content/profile";

/**
 * Fails until every personal statement is confirmed by Rebin and the CV
 * files exist. Run with `npm run check:release` before publishing.
 */
test("no provisional personal content remains", () => {
  const open: string[] = [];
  if (hero.availability.provisional) open.push(`Hero availability: ${hero.availability.note}`);
  if (aiWorkflow.provisional) open.push(`AI workflow note: ${aiWorkflow.note}`);
  if (about.lead.provisional) open.push(`About lead: ${about.lead.note}`);
  if (about.paragraphsProvisional) open.push("About paragraphs: confirm wording (education, LIA).");
  if (about.taught.provisional) open.push(`About: ${about.taught.note}`);
  for (const t of timeline) if (t.provisional) open.push(`Timeline "${t.title.en}": ${t.note}`);
  expect(open, `\nProvisional items:\n- ${open.join("\n- ")}\n`).toEqual([]);
});

test("approved CV files are configured", () => {
  expect(cvFiles.en, "English CV PDF missing").toBeTruthy();
  expect(cvFiles.sv, "Swedish CV PDF missing").toBeTruthy();
});
