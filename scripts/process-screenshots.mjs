#!/usr/bin/env node
/**
 * Turn raw, privacy-checked captures into optimised site images.
 *
 *   node scripts/process-screenshots.mjs <raw-dir>
 *
 * <raw-dir> holds one folder per project slug, each with PNG originals and a
 * manifest.json written at capture time (source repo, commit, viewport,
 * privacy check, English alt text). Originals never enter the repository.
 *
 * Outputs:
 *   public/images/projects/<slug>/<name>.webp
 *   lib/content/generated/screenshots.json   (registry used by the site)
 *   <raw-dir>/../screenshot-manifest.json  (provenance, kept outside the repo)
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const RAW = process.argv[2];
if (!RAW || !fs.existsSync(RAW)) {
  console.error("Usage: node scripts/process-screenshots.mjs <raw-dir>");
  process.exit(1);
}

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "images", "projects");
const REGISTRY = path.join(ROOT, "lib", "content", "generated", "screenshots.json");
// Provenance (source repos, commits, privacy checks) stays OUT of this public
// repository: it names private repositories. It is written next to <raw-dir>.
const PROVENANCE = path.join(path.dirname(path.resolve(RAW)), "screenshot-manifest.json");
/** Swedish alt text and captions (and the odd English caption correction). */
const TEXT = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts", "screenshot-text.json"), "utf8"));

/**
 * Only screenshots referenced by the listed portfolio are published. The
 * references are read from the content sources (ids like "practify/matching",
 * and rk("name") for RoutineKit's English/Swedish pairs). Retired projects'
 * images are never published.
 */
const RETIRED = new Set(["zenbu", "klang", "strajk-bowling", "bulletin-board", "airbean-chatbot", "language-coach"]);
const CONTENT_SOURCES = [
  "lib/content/projects/flagships.ts",
  "lib/content/projects/showcase.ts",
  "lib/content/projects/projects.ts",
  "components/home/flagships.tsx",
];
const referenced = new Set();
for (const file of CONTENT_SOURCES) {
  const src = fs.readFileSync(path.join(ROOT, file), "utf8");
  for (const m of src.matchAll(/id: "([a-z0-9-]+\/[a-z0-9-]+)"/g)) referenced.add(m[1]);
  for (const m of src.matchAll(/rk\("([a-z0-9-]+)"\)/g)) {
    referenced.add(`routinekit/${m[1]}-en`);
    referenced.add(`routinekit/${m[1]}-sv`);
  }
}

/** Files that are deliberately not published (privacy or relevance). */
const EXCLUDE = new Set([
  "technova-rag/supabase-table", // shows organisation/project names and RLS badges
  "routinekit/native-selftest-sv", // developer-only screen
  "klang/landing", // Klang left out: no real app screens, marketing page has invented figures
  "klang/landing-mobile",
]);

/** Address-bar label for browser frames. Never a private URL. */
const FRAME_LABEL = {
  practify: (e) => (e.source === "live-public" ? `practify.se${e.url_or_route?.replace(/^https?:\/\/[^/]+/, "") ?? ""}` : "Practify · local test data"),
  vowenora: () => "Vowenora · local build, fictional data",
  "wedding-memories": () => "Wedding Memories · local demo",
  "ai-job-hunter": () => "AI Job Hunter · synthetic data",
  "autopilot-reels": () => "AutopilotReels · local, fake providers",
  "technova-rag": () => "TechNova · local",
  zenbu: () => "Zenbu · local",
  "aura-budget": () => "Aura Budget · demo mode",
  checkin: () => "checkin · local demo",
};

const registry = {};
const provenance = [];

function kindFor(w, h, entry) {
  if (entry.kind) return entry.kind;
  const r = w / h;
  if (r < 0.62) return "mobile";
  if (r > 1.45) return "desktop";
  return "plain";
}

for (const slug of fs.readdirSync(RAW).sort()) {
  const dir = path.join(RAW, slug);
  const manifestPath = path.join(dir, "manifest.json");
  if (!fs.statSync(dir).isDirectory() || !fs.existsSync(manifestPath)) continue;
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const entries = Array.isArray(manifest) ? manifest : manifest.entries ?? manifest.images ?? [];

  for (const entry of entries) {
    const file = entry.file;
    const name = path.basename(file, path.extname(file));
    const id = `${slug}/${name}`;
    if (EXCLUDE.has(id) || RETIRED.has(slug) || !referenced.has(id)) continue;
    const src = path.join(dir, file);
    if (!fs.existsSync(src)) {
      console.warn(`missing file for ${id}`);
      continue;
    }

    let img = sharp(src);
    const meta = await img.metadata();
    let { width, height } = meta;

    // Android captures: remove the status bar and gesture handle.
    if (entry.status_bar || /android|emulator|pixel/i.test(`${entry.viewport_or_device ?? ""}`)) {
      const top = Math.round(height * 0.03);
      const bottom = Math.round(height * 0.022);
      img = img.extract({ left: 0, top, width, height: height - top - bottom });
      height = height - top - bottom;
    }

    const kind = kindFor(width, height, entry);
    const maxW = kind === "desktop" ? 2400 : kind === "mobile" ? 1179 : 1600;
    if (width > maxW) {
      height = Math.round((height * maxW) / width);
      width = maxW;
      img = img.resize({ width });
    }

    const outDir = path.join(OUT_DIR, slug);
    fs.mkdirSync(outDir, { recursive: true });
    const outFile = path.join(outDir, `${name}.webp`);
    await img.webp({ quality: kind === "mobile" ? 84 : 82, effort: 5 }).toFile(outFile);
    const bytes = fs.statSync(outFile).size;

    const altEn = entry.alt_en ?? entry.alt ?? "";
    const text = TEXT[id] ?? {};
    const altSv = text.alt;
    const captionEn = text.captionEn ?? entry.caption_en;
    const frameLabel = kind === "desktop" ? FRAME_LABEL[slug]?.(entry) : undefined;

    registry[id] = {
      id,
      src: `/images/projects/${slug}/${name}.webp`,
      width,
      height,
      kind,
      alt: { en: altEn, sv: altSv ?? altEn },
      ...(captionEn ? { caption: { en: captionEn, sv: text.caption ?? captionEn } } : {}),
      translated: Boolean(altSv),
      ...(frameLabel ? { frameLabel } : {}),
    };

    provenance.push({
      id,
      output: `public/images/projects/${slug}/${name}.webp`,
      bytes,
      width,
      height,
      kind,
      source: entry.source,
      repo: entry.repo,
      branch: entry.branch,
      commit: entry.commit,
      route: entry.route ?? entry.url_or_route ?? entry.route_or_path ?? entry.path_or_route,
      viewport: entry.viewport ?? entry.viewport_or_device,
      dpr: entry.dpr,
      captured: entry.captured_at ?? entry.captured_at_or_commit_date,
      data: entry.data,
      privacy_check: entry.privacy_check,
      local_modifications: entry.local_modifications,
    });
  }
}

const sorted = Object.fromEntries(Object.entries(registry).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(REGISTRY, `${JSON.stringify(sorted, null, 2)}\n`);
fs.writeFileSync(PROVENANCE, `${JSON.stringify(provenance.sort((a, b) => a.id.localeCompare(b.id)), null, 2)}\n`);
const total = provenance.reduce((s, p) => s + p.bytes, 0);
console.log(`processed ${provenance.length} images, ${(total / 1024 / 1024).toFixed(1)} MB total`);
