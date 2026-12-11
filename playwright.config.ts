import { defineConfig, devices } from "@playwright/test";

import { STUB_API_PORT, STUB_WEB_KEY } from "./tests/support/stub";

const port = Number(process.env.PORT ?? 3100);

/**
 * Tests run against a production build (`npm run build` first).
 * - unit: pure functions, no browser page needed
 * - e2e: interaction tests in Chromium
 * - visual: screenshot capture only (`npm run screenshots`), never a pass/fail gate
 */
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "unit", testDir: "./tests/unit" },
    { name: "e2e", testDir: "./tests/e2e", use: { ...devices["Desktop Chrome"] } },
    { name: "visual", testDir: "./tests/visual", use: { ...devices["Desktop Chrome"] } },
  ],
  // Unit tests need no server: run them with NO_SERVER=1. The app talks to a
  // local stub of Learnova-Api (tests/support/stub-api.mjs), not a real API.
  webServer: process.env.NO_SERVER
    ? undefined
    : [
        {
          command: `node tests/support/stub-api.mjs ${STUB_API_PORT}`,
          url: `http://127.0.0.1:${STUB_API_PORT}/__stub/last-auth`,
          reuseExistingServer: false,
          timeout: 30_000,
        },
        {
          command: `npx next start -p ${port} -H 127.0.0.1`,
          url: `http://127.0.0.1:${port}`,
          reuseExistingServer: false,
          timeout: 120_000,
          env: { LEARNOVA_API_URL: `http://127.0.0.1:${STUB_API_PORT}`, LEARNOVA_WEB_KEY: STUB_WEB_KEY },
        },
      ],
});
