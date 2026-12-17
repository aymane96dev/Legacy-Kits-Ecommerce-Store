"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";

export type CurrencyCode = "USD" | "EUR" | "GBP" | "DH";

export interface CurrencyOption {
  code: CurrencyCode;
  label: string;
  symbol: string;
  rate: number; // Relative to GBP base
  position: "prefix" | "suffix";
}

export const CURRENCIES: Record<CurrencyCode, CurrencyOption> = {
  USD: {
    code: "USD",
    label: "Dollar ($)",
    symbol: "$",
    rate: 1.28,
    position: "prefix",
  },
  EUR: {
    code: "EUR",
    label: "Euro (€)",
    symbol: "€",
    rate: 1.17,
    position: "prefix",
  },
  GBP: {
    code: "GBP",
    label: "GBP (£)",
    symbol: "£",
    rate: 1.0,
    position: "prefix",
  },
  DH: {
    code: "DH",
    label: "Dirham (DH)",
    symbol: "DH",
    rate: 4.7,
    position: "suffix",
  },
};

export const CURRENCY_LIST: CurrencyOption[] = [
  CURRENCIES.USD,
  CURRENCIES.EUR,
  CURRENCIES.GBP,
  CURRENCIES.DH,
];

interface CurrencyContextType {
  currency: CurrencyOption;
  setCurrencyByCode: (code: CurrencyCode) => void;
  formatPrice: (amountInGbp: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

const STORAGE_KEY = "legacy_kits_currency";

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener("currency-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("currency-change", callback);
  };
}

function getSnapshot(): CurrencyCode {
  if (typeof window === "undefined") return "GBP";
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as CurrencyCode | null;
    if (saved && CURRENCIES[saved]) return saved;
  } catch {
    // Ignore storage errors
  }
  return "GBP";
}

function getServerSnapshot(): CurrencyCode {
  return "GBP";
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const currentCode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const currency = CURRENCIES[currentCode] || CURRENCIES.GBP;

  const setCurrencyByCode = (code: CurrencyCode) => {
    try {
      localStorage.setItem(STORAGE_KEY, code);
      window.dispatchEvent(new Event("currency-change"));
    } catch {
      // Ignore storage errors
    }
  };

  const formatPrice = (amountInGbp: number): string => {
    const converted = Math.round(amountInGbp * currency.rate);
    const formattedNumber = converted.toLocaleString("en-US");

    if (currency.position === "prefix") {
      return `${currency.symbol}${formattedNumber}`;
    }
    return `${formattedNumber} ${currency.symbol}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrencyByCode, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextType {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}
