import { expect, test, type Page } from "@playwright/test";
import { accounts, SESSION_COOKIE, signIn, STUB_API_URL, STUB_WEB_KEY } from "../support/stub";

const uniqueEmail = (prefix: string) => `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1e6)}@example.com`;

async function fillLogin(page: Page, email: string, password: string) {
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Kata sandi", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Masuk", exact: true }).click();
}

async function sessionCookie(page: Page) {
  return (await page.context().cookies()).find((cookie) => cookie.name === SESSION_COOKIE);
}

test.describe("auth form behaviour", () => {
  test("empty login shows linked errors and focuses the first invalid field", async ({ page }) => {
    await page.goto("/auth/login");
    await page.getByRole("button", { name: "Masuk", exact: true }).click();

    const email = page.getByLabel("Email");
    await expect(email).toBeFocused();
    await expect(email).toHaveAttribute("aria-invalid", "true");
    await expect(email).toHaveAccessibleDescription(/Masukkan alamat email/);
    await expect(page.getByLabel("Kata sandi", { exact: true })).toHaveAccessibleDescription(/Masukkan kata sandi/);
  });

  test("register validates name first and shows the password rule", async ({ page }) => {
    await page.goto("/auth/register");
    await page.getByRole("button", { name: "Buat akun siswa" }).click();
    await expect(page.getByLabel("Nama lengkap")).toBeFocused();

    await page.getByLabel("Nama lengkap").fill("Alya");
    await page.getByLabel("Email").fill("alya@example.com");
    await page.getByLabel("Kata sandi", { exact: true }).fill("pendek");
    await page.getByRole("button", { name: "Buat akun siswa" }).click();
    await expect(page.getByText("Kata sandi minimal 8 karakter.")).toBeVisible();
  });

  test("password visibility toggle changes type and accessible name", async ({ page }) => {
    await page.goto("/auth/login");
    const password = page.getByLabel("Kata sandi", { exact: true });
    await password.fill("rahasia123");
    const toggle = page.getByRole("button", { name: "Tampilkan kata sandi" });
    await expect(toggle).toHaveAttribute("aria-pressed", "false");

    await toggle.click();
    await expect(password).toHaveAttribute("type", "text");
    const hide = page.getByRole("button", { name: "Sembunyikan kata sandi" });
    await expect(hide).toHaveAttribute("aria-pressed", "true");
    await hide.click();
    await expect(password).toHaveAttribute("type", "password");
  });
});

test.describe("login against the API", () => {
  test("student signs in, lands on their dashboard, and the session cookie is httpOnly", async ({ page }) => {
    await page.goto("/auth/login");
    await fillLogin(page, accounts.student.email, accounts.student.password);

    await expect(page).toHaveURL(/\/dashboard\/student$/);
    await expect(page.getByText(accounts.student.name).first()).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Halo, Alya");
    expect(page.url()).not.toContain("rahasia");

    const cookie = await sessionCookie(page);
    expect(cookie?.httpOnly).toBe(true);
    expect(cookie?.sameSite).toBe("Lax");
    expect(await page.evaluate(() => document.cookie)).not.toContain(SESSION_COOKIE);
  });

  test("each role lands on its own dashboard", async ({ page }) => {
    await page.goto("/auth/login");
    await fillLogin(page, accounts.instructor.email, accounts.instructor.password);
    await expect(page).toHaveURL(/\/dashboard\/lecture$/);

    await page.context().clearCookies();
    await page.goto("/auth/login");
    await fillLogin(page, accounts.admin.email, accounts.admin.password);
    await expect(page).toHaveURL(/\/dashboard\/admin$/);
  });

  test("wrong password shows the API's answer in Indonesian and keeps the email", async ({ page }) => {
    await page.goto("/auth/login");
    await fillLogin(page, accounts.student.email, "salah-total");

    const alert = page.locator("#status-formulir");
    await expect(alert).toContainText("Email atau kata sandi salah.");
    await expect(alert).toBeFocused();
    await expect(page.getByLabel("Email")).toHaveValue(accounts.student.email);
    await expect(page.getByLabel("Kata sandi", { exact: true })).toHaveValue("");
    await expect(page).toHaveURL(/\/auth\/login$/);
    expect(await sessionCookie(page)).toBeUndefined();
  });

  test("pending instructor and rate limit get honest messages", async ({ page }) => {
    await page.goto("/auth/login");
    await fillLogin(page, accounts.pending.email, accounts.pending.password);
    await expect(page.locator("#status-formulir")).toContainText("masih menunggu persetujuan admin");

    await fillLogin(page, "batas@example.com", "apa-saja-123");
    await expect(page.locator("#status-formulir")).toContainText("Terlalu banyak percobaan");
    expect(await sessionCookie(page)).toBeUndefined();
  });

  test("login works without JavaScript", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await context.newPage();
    await page.goto("/auth/login");
    await fillLogin(page, accounts.student.email, accounts.student.password);
    await expect(page).toHaveURL(/\/dashboard\/student$/);
    await context.close();
  });

  test("the web key and the visitor IP from the proxy reach the API", async ({ browser, baseURL, request }) => {
    const context = await browser.newContext({ baseURL, extraHTTPHeaders: { "x-forwarded-for": "198.51.100.23" } });
    const page = await context.newPage();
    await page.goto("/auth/login");
    await fillLogin(page, accounts.instructor.email, "salah-untuk-uji-ip");
    await expect(page.locator("#status-formulir")).toContainText("Email atau kata sandi salah.");

    const seen = await (await request.get(`${STUB_API_URL}/__stub/last-auth?email=${accounts.instructor.email}`)).json();
    expect(seen).toEqual({ webKey: STUB_WEB_KEY, clientIp: "198.51.100.23" });
    await context.close();
  });
});

test.describe("registration against the API", () => {
  test("new student is signed in and greeted by name", async ({ page }) => {
    await page.goto("/auth/register");
    await page.getByLabel("Nama lengkap").fill("Dewi Anggraini");
    await page.getByLabel("Email").fill(uniqueEmail("dewi"));
    await page.getByLabel("Kata sandi", { exact: true }).fill("kata-sandi-baru-1");
    await page.getByRole("button", { name: "Buat akun siswa" }).click();

    await expect(page).toHaveURL(/\/dashboard\/student$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Halo, Dewi");
  });

  test("an email that is already registered is flagged on the email field", async ({ page }) => {
    await page.goto("/auth/register");
    await page.getByLabel("Nama lengkap").fill("Raka Pratama");
    await page.getByLabel("Email").fill("terdaftar@example.com");
    await page.getByLabel("Kata sandi", { exact: true }).fill("kata-sandi-baru-1");
    await page.getByRole("button", { name: "Buat akun siswa" }).click();

    const email = page.getByLabel("Email");
    await expect(email).toHaveAccessibleDescription(/sudah terdaftar/);
    await expect(email).toBeFocused();
    await expect(page.getByLabel("Nama lengkap")).toHaveValue("Raka Pratama");
  });

  test("instructor registration reports pending approval and signs nobody in", async ({ page }) => {
    const email = uniqueEmail("instruktur");
    await page.goto("/auth/register-instructor");
    await page.getByLabel("Nama lengkap").fill("Fajar Nugroho");
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Kata sandi", { exact: true }).fill("kata-sandi-baru-1");
    await page.getByRole("button", { name: "Kirim pendaftaran instruktur" }).click();

    await expect(page.getByText("Pendaftaran instruktur terkirim")).toBeVisible();
    await expect(page.getByText(email)).toBeVisible();
    expect(await sessionCookie(page)).toBeUndefined();
  });
});

test.describe("session and access", () => {
  test("dashboards require a session", async ({ page }) => {
    await page.goto("/dashboard/admin");
    await expect(page).toHaveURL(/\/auth\/login\?sesi=diperlukan$/);
    await expect(page.getByText("Masuk dulu untuk membuka dashboard.")).toBeVisible();
  });

  test("a user is sent to their own dashboard, not another role's", async ({ page, baseURL }) => {
    await signIn(page.context(), baseURL, "student");
    await page.goto("/dashboard/admin");
    await expect(page).toHaveURL(/\/dashboard\/student$/);
    await page.goto("/auth/login");
    await expect(page).toHaveURL(/\/dashboard\/student$/);
  });

  test("an expired or forged session is treated as signed out", async ({ page, baseURL }) => {
    await page.context().addCookies([{ name: SESSION_COOKIE, value: "bukan-token-asli", url: baseURL! }]);
    await page.goto("/dashboard/student");
    await expect(page).toHaveURL(/\/auth\/login\?sesi=diperlukan$/);
  });

  test("logout clears the session and dashboards lock again", async ({ page, baseURL }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await signIn(page.context(), baseURL, "instructor");
    await page.goto("/dashboard/lecture");
    await page.getByRole("button", { name: "Keluar" }).click();

    await expect(page).toHaveURL(/\/auth\/login\?keluar=1$/);
    await expect(page.getByText("Anda sudah keluar dari Learnova.")).toBeVisible();
    expect(await sessionCookie(page)).toBeUndefined();
    await page.goto("/dashboard/lecture");
    await expect(page).toHaveURL(/\/auth\/login\?sesi=diperlukan$/);
  });

  test("when the API fails, the dashboard says so instead of showing data", async ({ page, baseURL }) => {
    await page.context().addCookies([{ name: SESSION_COOKIE, value: "stub-token-api-error", url: baseURL! }]);
    await page.goto("/dashboard/student");
    await expect(page.getByText("Dashboard belum bisa dibuka")).toBeVisible();
    await expect(page.getByRole("button", { name: "Coba lagi" })).toBeVisible();
  });
});
