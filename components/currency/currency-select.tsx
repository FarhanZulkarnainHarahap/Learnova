"use client";

import { CURRENCIES, CURRENCY_LABELS, isCurrencyCode } from "@/lib/currency";
import { useCurrency } from "./currency-store";

export function CurrencySelect({ id, tone = "light" }: { id: string; tone?: "light" | "night" }) {
  const [currency, setCurrency] = useCurrency();
  const night = tone === "night";

  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className={`text-sm font-medium ${night ? "text-night-ink-muted" : "text-ink-muted"}`}>
        Mata uang
      </label>
      <select
        id={id}
        value={currency}
        onChange={(event) => {
          if (isCurrencyCode(event.target.value)) setCurrency(event.target.value);
        }}
        className={`h-10 rounded-md border px-2.5 text-sm font-semibold transition-colors duration-(--dur-fast) ${
          night
            ? "border-night-line bg-night-raised text-white hover:border-night-ink-muted"
            : "border-control bg-surface text-ink hover:border-ink-muted"
        }`}
      >
        {CURRENCIES.map((code) => (
          <option key={code} value={code}>
            {CURRENCY_LABELS[code]}
          </option>
        ))}
      </select>
    </div>
  );
}
