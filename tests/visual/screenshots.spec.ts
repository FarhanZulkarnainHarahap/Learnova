import { test } from "@playwright/test";

/**
 * Captures full-page screenshots of every route at the five audited widths.
 * Output folder is chosen with SHOT_DIR (default docs/screenshots/after).
 * Set REDUCED_MOTION=1 to capture with prefers-reduced-motion: reduce.
 */
const routes = [
  ["home", "/"],
  ["login", "/auth/login"],
  ["register", "/auth/register"],
  ["register-instructor", "/auth/register-instructor"],
  ["student", "/dashboard/student"],
  ["lecture", "/dashboard/lecture"],
  ["admin", "/dashboard/admin"],
] as const;

const widths = [375, 768, 1024, 1440, 1920];
const outDir = process.env.SHOT_DIR ?? "docs/screenshots/after";
const reduced = process.env.REDUCED_MOTION === "1";

for (const [name, path] of routes) {
  for (const width of widths) {
    test(`${name} @${width}`, async ({ page }) => {
      if (reduced) await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      // Let the one-time hero entrance finish before capturing.
      await page.waitForTimeout(1500);
      await page.screenshot({ path: `${outDir}/${name}-${width}.png`, fullPage: true });
    });
  }
}
