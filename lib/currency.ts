/**
 * Display-only currency conversion.
 *
 * The Learnova API prices courses in whole rupiah and Midtrans charges in IDR
 * only. Other currencies are indicative estimates from a fixed table: they are
 * not market rates and must always be shown with the "≈" marker.
 */
export const CURRENCIES = ["IDR", "USD", "EUR", "JPY", "CNY"] as const;

export type CurrencyCode = (typeof CURRENCIES)[number];

export const DEFAULT_CURRENCY: CurrencyCode = "IDR";

/** Rupiah per one unit of each currency. Static demo reference values. */
export const IDR_PER_UNIT: Record<CurrencyCode, number> = {
  IDR: 1,
  USD: 16000,
  EUR: 18500,
  JPY: 105,
  CNY: 2250,
};

export const CURRENCY_LABELS: Record<CurrencyCode, string> = {
  IDR: "IDR · Rupiah",
  USD: "USD · Dolar AS",
  EUR: "EUR · Euro",
  JPY: "JPY · Yen",
  CNY: "CNY · Yuan",
};

export const RATE_NOTE = "Kurs perkiraan statis, bukan kurs pasar. Pembayaran diproses dalam Rupiah.";

export function isCurrencyCode(value: unknown): value is CurrencyCode {
  return typeof value === "string" && (CURRENCIES as readonly string[]).includes(value);
}

export function parseStoredCurrency(value: string | null | undefined): CurrencyCode {
  return isCurrencyCode(value) ? value : DEFAULT_CURRENCY;
}

const formatters = new Map<CurrencyCode, Intl.NumberFormat>();

function formatterFor(currency: CurrencyCode) {
  let formatter = formatters.get(currency);
  if (!formatter) {
    const digits = currency === "IDR" || currency === "JPY" ? 0 : 2;
    formatter = new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
    formatters.set(currency, formatter);
  }
  return formatter;
}

/** Formats a whole-rupiah amount in the chosen currency. */
export function formatPrice(idr: number, currency: CurrencyCode): string {
  const amount = idr / IDR_PER_UNIT[currency];
  const formatted = formatterFor(currency).format(amount).replace(/ /g, " ");
  return currency === "IDR" ? formatted : `≈ ${formatted}`;
}
