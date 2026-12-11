import type { BrowserContext } from "@playwright/test";

/** Shared with playwright.config.ts: where the stub API listens and the web key the app sends it. */
export const STUB_API_PORT = 4199;
export const STUB_API_URL = `http://127.0.0.1:${STUB_API_PORT}`;
export const STUB_WEB_KEY = "stub-web-key-for-e2e-tests-only-0123456789";
export const SESSION_COOKIE = "learnova_session";

/** Fixed accounts in tests/support/stub-api.mjs. */
export const accounts = {
  student: { email: "siswa@example.com", password: "rahasia-siswa-1", token: "stub-token-u-student", name: "Alya Fadhila" },
  instructor: { email: "instruktur@example.com", password: "rahasia-instruktur-1", token: "stub-token-u-instructor", name: "Sarah Wijaya" },
  admin: { email: "admin@example.com", password: "rahasia-admin-1", token: "stub-token-u-admin", name: "Admin Learnova" },
  pending: { email: "menunggu@example.com", password: "rahasia-menunggu-1" },
} as const;

/** Signs a context in without the form, for tests about dashboards rather than login. */
export async function signIn(context: BrowserContext, baseURL: string | undefined, role: "student" | "instructor" | "admin") {
  await context.addCookies([{ name: SESSION_COOKIE, value: accounts[role].token, url: baseURL ?? "http://127.0.0.1:3100", httpOnly: true, sameSite: "Lax" }]);
}
