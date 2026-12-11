import { expect, test, type Page } from "@playwright/test";
import { signIn } from "../support/stub";

const dashboards = [
  ["/dashboard/student", "student"],
  ["/dashboard/lecture", "instructor"],
  ["/dashboard/admin", "admin"],
] as const;
type Account = (typeof dashboards)[number][1];

/** Opens a dashboard signed in as the account that owns it (cookie set directly; login itself is tested in auth.spec). */
async function openAs(page: Page, account: Account, path: string) {
  await signIn(page.context(), test.info().project.use.baseURL, account);
  await page.goto(path);
}

/** Click the visible segment label (as a pointer user would), then confirm the radio is checked. */
async function chooseSegment(page: Page, name: RegExp, scope = "main") {
  await page.locator(scope).locator("label").filter({ hasText: name }).first().click();
  await expect(page.locator(scope).getByRole("radio", { name }).first()).toBeChecked();
}

test.describe("dashboards", () => {
  for (const [path, account] of dashboards) {
    test(`${path} is labelled as demo, noindex, and has no horizontal overflow at 375px`, async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 800 });
      await openAs(page, account, path);
      await expect(page.getByText("Data demo").first()).toBeVisible();
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test("student course filter shows only completed courses", async ({ page }) => {
    await openAs(page, "student", "/dashboard/student");
    await chooseSegment(page, /^Selesai/);
    const rows = page.locator("[data-enrollment]");
    await expect(rows).toHaveCount(2);
    for (const state of await rows.evaluateAll((nodes) => nodes.map((n) => n.getAttribute("data-enrollment")))) {
      expect(state).toBe("selesai");
    }
  });

  test("continue button is unavailable with a visible reason", async ({ page }) => {
    await openAs(page, "student", "/dashboard/student");
    const button = page.getByRole("button", { name: "Lanjutkan pelajaran" });
    await expect(button).toBeDisabled();
    await expect(button).toHaveAccessibleDescription(/Pemutar pelajaran belum tersedia/);
  });

  test("instructor status filter and search narrow the table", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openAs(page, "instructor", "/dashboard/lecture");
    await chooseSegment(page, /^Draf/);
    const rows = page.locator("table tbody tr");
    await expect(rows).toHaveCount(2);
    await page.getByLabel("Cari judul kursus").fill("performa");
    await expect(rows).toHaveCount(1);
    await page.getByLabel("Cari judul kursus").fill("tidak ada");
    await page.getByRole("button", { name: "Hapus filter" }).click();
    await expect(rows).toHaveCount(6);
  });

  test("admin review tabs follow the ARIA keyboard pattern", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openAs(page, "admin", "/dashboard/admin");
    const instructorTab = page.getByRole("tab", { name: /Instruktur/ });
    const courseTab = page.getByRole("tab", { name: /Kursus/ });
    await expect(instructorTab).toHaveAttribute("aria-selected", "true");
    await instructorTab.focus();
    await page.keyboard.press("ArrowRight");
    await expect(courseTab).toBeFocused();
    await expect(courseTab).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel", { name: /Kursus/ })).toContainText("Copywriting untuk Media Sosial");
    await page.keyboard.press("Home");
    await expect(instructorTab).toHaveAttribute("aria-selected", "true");
  });

  test("admin payment filter shows failed payments only", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openAs(page, "admin", "/dashboard/admin");
    await chooseSegment(page, /^Gagal/, "#pembayaran");
    const rows = page.locator("#pembayaran table tbody tr");
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText("LNV-2612-0145");
  });

  test("mobile dashboard drawer closes on Escape and after following a section link", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await openAs(page, "admin", "/dashboard/admin");
    const trigger = page.getByRole("button", { name: "Buka navigasi dashboard" });
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "Konsol admin" });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();

    await trigger.click();
    await dialog.getByRole("link", { name: "Pembayaran" }).click();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/#pembayaran$/);
  });

  test("tables become stacked lists on small screens", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await openAs(page, "instructor", "/dashboard/lecture");
    await expect(page.locator("#kursus table")).toBeHidden();
    await expect(page.getByRole("list", { name: /Daftar kursus instruktur/ })).toBeVisible();
  });
});

test("pages render without console errors or hydration warnings", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" || /hydrat/i.test(message.text())) problems.push(message.text());
  });
  page.on("pageerror", (error) => problems.push(error.message));
  for (const path of ["/", "/auth/login", "/auth/register", "/auth/register-instructor"]) {
    await page.goto(path, { waitUntil: "networkidle" });
  }
  for (const [path, account] of dashboards) {
    await signIn(page.context(), test.info().project.use.baseURL, account);
    await page.goto(path, { waitUntil: "networkidle" });
  }
  expect(problems).toEqual([]);
});
