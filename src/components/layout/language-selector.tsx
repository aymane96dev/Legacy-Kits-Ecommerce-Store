"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { FlagIcon, LanguageCode } from "@/components/common/flag-icon";
import { useLanguage, LANGUAGE_LIST } from "@/context/language-context";
import { cn } from "@/lib/utils";

export function LanguageSelector({ className }: { className?: string }) {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleSelect = (code: LanguageCode) => {
    setIsOpen(false);
    setLanguage(code);
  };

  return (
    <div ref={dropdownRef} className={cn("relative inline-block text-left", className)}>
      {/* Styled Button with Country Flag Icon */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "h-9 px-2 flex items-center gap-1.5 border border-transparent hover:border-border hover:bg-vintage-gold/10 text-charcoal transition-all cursor-pointer rounded-none focus:outline-none focus:border-border",
          isOpen && "bg-vintage-gold/10 border-border/80"
        )}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label={t.header.languageMenuTitle}
      >
        <FlagIcon country={language} />
        <ChevronDown
          className={cn(
            "w-3 h-3 text-vintage-gold transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className="absolute right-0 mt-1.5 min-w-[175px] bg-card border border-border shadow-xl py-1 z-50 animate-in fade-in-0 zoom-in-95 duration-150 backdrop-blur-md"
          role="menu"
          aria-orientation="vertical"
        >
          <div className="px-3 py-1.5 border-b border-border/60 text-[9px] uppercase font-sans tracking-[0.22em] text-[#807564] font-semibold">
            {t.header.languageMenuTitle}
          </div>

          <div className="py-1">
            {LANGUAGE_LIST.map((item) => {
              const isSelected = item.code === language;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleSelect(item.code)}
                  className={cn(
                    "w-full flex items-center justify-between gap-3 px-3.5 py-2 text-xs font-sans tracking-wide transition-colors text-left cursor-pointer group",
                    isSelected
                      ? "bg-vintage-gold/15 text-charcoal font-semibold"
                      : "text-muted-foreground hover:bg-vintage-gold/10 hover:text-primary-red"
                  )}
                  role="menuitem"
                >
                  {/* Flag icon on the left, language name on the right of it */}
                  <div className="flex items-center gap-2.5">
                    <FlagIcon country={item.code} />
                    <span className="group-hover:translate-x-0.5 transition-transform">
                      {item.nativeName}
                    </span>
                  </div>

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
