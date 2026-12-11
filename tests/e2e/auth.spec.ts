import { expect, test } from "@playwright/test";

test.describe("auth forms", () => {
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

  test("valid submit sends nothing and says so honestly", async ({ page }) => {
    const requests: string[] = [];
    page.on("request", (request) => {
      if (request.method() !== "GET") requests.push(`${request.method()} ${request.url()}`);
    });
    await page.goto("/auth/login");
    await page.getByLabel("Email").fill("alya@example.com");
    await page.getByLabel("Kata sandi", { exact: true }).fill("rahasia123");
    await page.getByRole("button", { name: "Masuk", exact: true }).click();

    await expect(page.getByText("Data sudah lengkap, tetapi tidak dikirim")).toBeVisible();
    expect(new URL(page.url()).search).toBe("");
    expect(page.url()).not.toContain("rahasia");
    expect(requests).toEqual([]);
  });

  test("instructor registration explains the admin review", async ({ page }) => {
    await page.goto("/auth/register-instructor");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Daftar sebagai instruktur");
    await expect(page.getByText("Admin meninjau setiap pendaftaran")).toBeVisible();
    await expect(page.getByLabel("Keahlian utama")).toHaveCount(0);
  });
});
