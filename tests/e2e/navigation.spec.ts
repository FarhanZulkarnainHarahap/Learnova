import { expect, test } from "@playwright/test";

test.describe("public navigation", () => {
  test("mobile menu opens, traps focus, closes with Escape and returns focus", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Buka menu" });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");

    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "Menu" });
    await expect(dialog).toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(dialog.getByRole("link", { name: "Kursus" })).toBeVisible();

    // Focus stays inside the modal dialog while tabbing.
    for (let i = 0; i < 12; i += 1) await page.keyboard.press("Tab");
    expect(await dialog.evaluate((node) => node.contains(document.activeElement))).toBe(true);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  test("keyboard user can reach the mobile menu and follow a link", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto("/");
    await page.getByRole("button", { name: "Buka menu" }).focus();
    await page.keyboard.press("Enter");
    await page.getByRole("dialog", { name: "Menu" }).getByRole("link", { name: "Cara belajar" }).click();
    await expect(page.getByRole("dialog", { name: "Menu" })).toBeHidden();
    await expect(page).toHaveURL(/#cara-belajar$/);
  });

  test("desktop navigation is visible and the skip link targets main content", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Navigasi utama" });
    await expect(nav.getByRole("link", { name: "Kursus" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Buka menu" })).toBeHidden();

    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Lewati ke konten utama" });
    await expect(skip).toBeFocused();
    await expect(skip).toHaveAttribute("href", "#konten");
  });

  test("no link on public pages points to a placeholder", async ({ page }) => {
    for (const path of ["/", "/auth/login", "/auth/register", "/auth/register-instructor"]) {
      await page.goto(path);
      expect(await page.locator('a[href="#"], a[href=""]').count(), path).toBe(0);
    }
  });

  test("unknown auth mode returns 404 instead of the login form", async ({ page }) => {
    const response = await page.goto("/auth/unknown");
    expect(response?.status()).toBe(404);
  });
});

test("with reduced motion the mobile menu fades in place instead of sliding", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 375, height: 800 } });
  const page = await context.newPage();
  await page.goto("/");
  await page.getByRole("button", { name: "Buka menu" }).click();
  const dialog = page.getByRole("dialog", { name: "Menu" });
  await expect(dialog).toBeVisible();
  const style = await dialog.evaluate((node) => {
    const computed = getComputedStyle(node);
    return { transform: computed.transform, property: computed.transitionProperty };
  });
  expect(style.transform).toBe("none");
  expect(style.property).not.toContain("transform");
  await expect(dialog).toHaveCSS("opacity", "1");
  await context.close();
});
