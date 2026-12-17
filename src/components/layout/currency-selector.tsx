"use client";

import React, { useState, useRef, useEffect } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { useCurrency, CURRENCY_LIST, CurrencyCode } from "@/context/currency-context";
import { useLanguage } from "@/context/language-context";
import { cn } from "@/lib/utils";

interface CurrencySelectorProps {
  className?: string;
  align?: "left" | "right";
  variant?: "header" | "mobile";
}

export function CurrencySelector({
  className,
  align = "left",
  variant = "header",
}: CurrencySelectorProps) {
  const { currency, setCurrencyByCode } = useCurrency();
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (code: CurrencyCode) => {
    setCurrencyByCode(code);
    setIsOpen(false);
  };

  if (variant === "mobile") {
    return (
      <div className={cn("space-y-1.5", className)}>
        <span className="text-[10px] uppercase font-sans tracking-[0.25em] text-muted-foreground font-semibold block">
          {t.currency.selectCurrency}
        </span>
        <div className="grid grid-cols-2 gap-2">
          {CURRENCY_LIST.map((item) => {
            const isSelected = item.code === currency.code;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => handleSelect(item.code)}
                className={cn(
                  "flex items-center justify-between px-3 py-2 text-xs font-sans tracking-wider border transition-all text-left",
                  isSelected
                    ? "border-vintage-gold bg-vintage-gold/15 text-charcoal font-semibold"
                    : "border-border bg-background text-muted-foreground hover:border-vintage-gold/50 hover:text-charcoal"
                )}
              >
                <span>{item.label}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-vintage-gold shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={dropdownRef} className={cn("relative inline-block text-left", className)}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-1.5 text-xs font-sans uppercase tracking-widest text-muted-foreground hover:text-charcoal cursor-pointer transition-colors py-1 px-1.5 border border-transparent rounded-none focus:outline-none focus:border-border",
          isOpen && "text-charcoal border-border/80 bg-background/60"
        )}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <Globe className="w-3.5 h-3.5 text-vintage-gold shrink-0" />
        <span className="font-medium text-charcoal">{currency.label}</span>
        <ChevronDown
          className={cn(
            "w-3 h-3 text-vintage-gold transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {isOpen && (
        <div
          className={cn(
            "absolute z-50 mt-1.5 min-w-[160px] bg-card border border-border shadow-md py-1 animate-in fade-in-0 zoom-in-95 duration-150 backdrop-blur-md",
            align === "right" ? "right-0" : "left-0"
          )}
          role="menu"
          aria-orientation="vertical"
        >
          <div className="px-3 py-1 border-b border-border/60 text-[9px] uppercase font-sans tracking-[0.25em] text-[#807564] font-semibold">
            {t.currency.storeCurrency}
          </div>

          <div className="py-1">
            {CURRENCY_LIST.map((item) => {
              const isSelected = item.code === currency.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleSelect(item.code)}
                  className={cn(
                    "w-full flex items-center justify-between px-3.5 py-2 text-xs font-sans tracking-wider transition-colors text-left group",
                    isSelected
                      ? "bg-vintage-gold/15 text-charcoal font-semibold"
                      : "text-muted-foreground hover:bg-vintage-gold/10 hover:text-primary-red"
                  )}
                  role="menuitem"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    {item.label}
                  </span>
                  {isSelected && (
                    <Check className="w-3.5 h-3.5 text-vintage-gold shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
