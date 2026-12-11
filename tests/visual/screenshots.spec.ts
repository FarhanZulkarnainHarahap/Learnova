import { test } from "@playwright/test";
import { signIn } from "../support/stub";

/**
 * Captures full-page screenshots of every route at the five audited widths.
 * Output folder is chosen with SHOT_DIR (default docs/screenshots/after).
 * Set REDUCED_MOTION=1 to capture with prefers-reduced-motion: reduce.
 */
const routes = [
  ["home", "/", null],
  ["login", "/auth/login", null],
  ["register", "/auth/register", null],
  ["register-instructor", "/auth/register-instructor", null],
  // Dashboards need a session: signed in against the stub API.
  ["student", "/dashboard/student", "student"],
  ["lecture", "/dashboard/lecture", "instructor"],
  ["admin", "/dashboard/admin", "admin"],
] as const;

const widths = [375, 768, 1024, 1440, 1920];
const outDir = process.env.SHOT_DIR ?? "docs/screenshots/after";
const reduced = process.env.REDUCED_MOTION === "1";

for (const [name, path, account] of routes) {
  for (const width of widths) {
    test(`${name} @${width}`, async ({ page, baseURL }) => {
      if (account) await signIn(page.context(), baseURL, account);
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
