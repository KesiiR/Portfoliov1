import { defineConfig } from "@playwright/test";

/**
 * Browser tests run against the production build (`npm run build` first).
 * Uses the locally installed Google Chrome, so no browser download is needed.
 */
const PORT = Number(process.env.PORT ?? 3900);

export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  fullyParallel: true,
  workers: 4,
  reporter: [["list"], ["html", { open: "never", outputFolder: "playwright-report" }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel: "chrome",
    reducedMotion: "reduce",
  },
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
