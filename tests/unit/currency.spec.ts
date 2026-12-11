import { expect, test } from "@playwright/test";
import { CURRENCIES, formatPrice, isCurrencyCode, parseStoredCurrency } from "../../lib/currency";

test("offers exactly the five requested currencies", () => {
  expect([...CURRENCIES]).toEqual(["IDR", "USD", "EUR", "JPY", "CNY"]);
});

test("IDR is exact, whole rupiah, without the estimate marker", () => {
  const value = formatPrice(299000, "IDR");
  expect(value).toContain("Rp");
  expect(value).toContain("299.000");
  expect(value.startsWith("≈")).toBe(false);
});

test("foreign currencies are marked as estimates", () => {
  const usd = formatPrice(160000, "USD");
  expect(usd.startsWith("≈")).toBe(true);
  expect(usd).toContain("10,00");
  expect(formatPrice(185000, "EUR")).toContain("10,00");
  expect(formatPrice(225000, "CNY")).toContain("100,00");
});

test("JPY has no decimals", () => {
  const jpy = formatPrice(105000, "JPY");
  expect(jpy).toMatch(/1\.000$/);
  expect(jpy).not.toContain(",");
});

test("tampered or missing stored values fall back to IDR", () => {
  expect(isCurrencyCode("XYZ")).toBe(false);
  expect(isCurrencyCode("USD")).toBe(true);
  expect(parseStoredCurrency(null)).toBe("IDR");
  expect(parseStoredCurrency("<script>")).toBe("IDR");
  expect(parseStoredCurrency("JPY")).toBe("JPY");
});
