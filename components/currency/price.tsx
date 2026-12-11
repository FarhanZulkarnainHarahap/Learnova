"use client";

import { formatPrice } from "@/lib/currency";
import { useCurrency } from "./currency-store";

/** A whole-rupiah amount shown in the visitor's chosen display currency. */
export function Price({ idr, className = "" }: { idr: number; className?: string }) {
  const [currency] = useCurrency();
  const exact = formatPrice(idr, "IDR");
  const shown = formatPrice(idr, currency);

  return (
    <span className={`tabular ${className}`} title={currency === "IDR" ? undefined : `Harga resmi: ${exact}`}>
      {shown}
      {currency !== "IDR" && <span className="sr-only"> (perkiraan; harga resmi {exact})</span>}
    </span>
  );
}
