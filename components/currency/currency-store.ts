"use client";

import { useCallback, useSyncExternalStore } from "react";
import { DEFAULT_CURRENCY, parseStoredCurrency, type CurrencyCode } from "@/lib/currency";

const STORAGE_KEY = "learnova.currency";
const CHANGE_EVENT = "learnova:currency";

// Used only when localStorage is unavailable (blocked storage, privacy mode).
let memoryChoice: CurrencyCode | null = null;

function read(): CurrencyCode {
  try {
    return parseStoredCurrency(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return memoryChoice ?? DEFAULT_CURRENCY;
  }
}

function subscribe(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) onChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

/**
 * The chosen display currency. The server snapshot is always IDR, so the
 * prerendered HTML matches hydration; the stored choice applies right after.
 */
export function useCurrency(): [CurrencyCode, (next: CurrencyCode) => void] {
  const currency = useSyncExternalStore(subscribe, read, () => DEFAULT_CURRENCY);

  const setCurrency = useCallback((next: CurrencyCode) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      memoryChoice = next;
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return [currency, setCurrency];
}
