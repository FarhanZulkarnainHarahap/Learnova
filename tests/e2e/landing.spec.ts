import { expect, test } from "@playwright/test";

test.describe("landing catalogue", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("search filters the demo list locally and announces the count", async ({ page }) => {
    const search = page.getByLabel("Cari kursus");
    const list = page.locator("#kursus ul.divide-y > li");
    await expect(list).toHaveCount(6);

    await search.fill("python");
    await expect(list).toHaveCount(1);
    await expect(page.locator('#kursus [aria-live="polite"]')).toContainText("1 kursus");
    await expect(list.first()).toContainText("Analisis Data dengan Python");
  });

  test("category filter works with the keyboard", async ({ page }) => {
    const all = page.getByRole("radio", { name: /^Semua/ });
    await all.focus();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("radio", { name: /^Pengembangan/ })).toBeChecked();
    await expect(page.locator("#kursus ul.divide-y > li")).toHaveCount(2);
  });

  test("no matches shows an empty state that can be cleared", async ({ page }) => {
    await page.getByLabel("Cari kursus").fill("astronomi kuantum");
    await expect(page.getByText("Tidak ada kursus yang cocok")).toBeVisible();
    await page.getByRole("button", { name: "Hapus filter" }).click();
    await expect(page.locator("#kursus ul.divide-y > li")).toHaveCount(6);
    await expect(page.getByLabel("Cari kursus")).toHaveValue("");
  });

  test("currency choice converts prices as estimates and persists", async ({ page }) => {
    const firstPrice = page.locator("#kursus ul.divide-y > li").first().locator("dd").first();
    await expect(firstPrice).toContainText("Rp");

    await page.locator("#mata-uang-katalog").selectOption("USD");
    await expect(firstPrice).toContainText("≈");
    await expect(firstPrice).toContainText("US$");
    await expect(page.getByText("Kurs perkiraan statis, bukan kurs pasar.")).toBeVisible();

    await page.reload();
    await expect(page.locator("#mata-uang-katalog")).toHaveValue("USD");
    await expect(firstPrice).toContainText("US$");
  });

  test("tampered stored currency falls back to rupiah", async ({ page }) => {
    await page.evaluate(() => localStorage.setItem("learnova.currency", "BTC"));
    await page.reload();
    await expect(page.locator("#mata-uang-katalog")).toHaveValue("IDR");
  });

  test("public page makes no rating or student-count claims", async ({ page }) => {
    const text = await page.locator("main").innerText();
    expect(text).not.toMatch(/\d+(\.\d+)?k\+? (students|siswa)/i);
    expect(text).not.toMatch(/rating|★/i);
  });
});

test("hero headline is readable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  const heading = page.getByRole("heading", { level: 1 });
  // The CSS fail-safe reveals it within 1.2s even though no script runs.
  await expect(heading).toBeVisible({ timeout: 3000 });
  await expect(heading).toContainText("Kursus online skill digital");
  await context.close();
});

test("with reduced motion the hero is visible immediately and not split", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");
  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toBeVisible({ timeout: 500 });
  await expect(heading).not.toHaveAttribute("data-motion-pending", /.*/);
  expect(await heading.locator(".split-word").count()).toBe(0);
  await context.close();
});
