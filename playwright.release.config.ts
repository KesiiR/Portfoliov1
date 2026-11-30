import { defineConfig } from "@playwright/test";

/** Publication gate: no browser, just checks that nothing provisional remains. */
export default defineConfig({ testDir: "./release", reporter: [["list"]] });
