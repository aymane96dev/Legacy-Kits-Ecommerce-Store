"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Heart, Trash2, X, ArrowRight, Bookmark } from "lucide-react";
import { useFavorites } from "@/context/favorites-context";
import { useCurrency } from "@/context/currency-context";
import { useLanguage } from "@/context/language-context";
import { AddToBagButton } from "@/components/common/add-to-bag-button";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function FavoritesDropdown() {
  const { items, removeFromFavorites, clearFavorites, totalCount } = useFavorites();
  const { formatPrice } = useCurrency();
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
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

  return (
    <div ref={dropdownRef} className="relative inline-block text-left">
      {/* Heart Icon Trigger Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          "relative h-10 w-10 text-charcoal hover:text-primary-red transition-all cursor-pointer border border-transparent focus:outline-none focus:border-border",
          isOpen && "text-primary-red bg-vintage-gold/10 border-border/80"
        )}
        aria-label={t.header.savedLabel}
        aria-expanded={isOpen}
      >
        <Heart
          className={cn(
            "w-5 h-5 transition-colors",
            totalCount > 0 ? "fill-primary-red text-primary-red" : "text-charcoal hover:text-primary-red"
          )}
        />

        {/* Counter Badge */}
        {totalCount > 0 ? (
          <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-4 h-4 px-1 rounded-full bg-primary-red text-cream text-[10px] font-bold shadow-xs">
            {totalCount}
          </span>
        ) : (
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-vintage-gold rounded-full" />
        )}
      </Button>

      {/* Modern Styled Dropdown Menu */}
      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-[340px] sm:w-[410px] bg-card border border-border shadow-2xl z-50 animate-in fade-in-0 zoom-in-95 duration-150 backdrop-blur-md overflow-hidden"
          role="dialog"
          aria-label={t.favorites.title}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#EFE6D5] border-b border-border/80">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rotate-45 bg-primary-red" />
              <h3 className="font-heading text-lg tracking-wider text-charcoal">
                {t.favorites.title} ({totalCount}{" "}
                {totalCount === 1 ? t.favorites.itemSingular : t.favorites.itemPlural})
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 text-muted-foreground hover:text-charcoal cursor-pointer transition-colors"
              aria-label={t.favorites.closeLabel}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Favourites Items List */}
          {items.length === 0 ? (
            <div className="py-12 px-6 text-center space-y-3">
              <div className="w-12 h-12 mx-auto border border-dashed border-vintage-gold/60 flex items-center justify-center text-vintage-gold">
                <Heart className="w-6 h-6 opacity-60" />
              </div>
              <p className="font-heading text-xl text-charcoal tracking-wide">
                {t.favorites.emptyTitle}
              </p>
              <p className="text-xs text-muted-foreground font-sans leading-relaxed max-w-xs mx-auto">
                {t.favorites.emptyDesc}
              </p>
              <Link href="/products" onClick={() => setIsOpen(false)} className="inline-block">
                <Button variant="outline" size="sm" className="mt-2 text-xs">
                  {t.favorites.explore}
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <div className="max-h-[310px] overflow-y-auto divide-y divide-border/60 p-1">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 hover:bg-background/60 transition-colors space-y-2.5"
                  >
                    {/* Top Row: Title, Season & Remove Button */}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-heading text-base text-charcoal leading-tight">
                          {item.club}
                        </h4>
                        <div className="flex flex-wrap items-center gap-2 mt-0.5">
                          <span className="text-[11px] font-sans text-muted-foreground">
                            {item.season} • {item.type}
                          </span>
                          <span className="text-[9px] uppercase px-1.5 py-0.2 bg-vintage-gold/20 text-[#6E5528] border border-vintage-gold/40 font-semibold">
                            {item.condition}
                          </span>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button
                        type="button"
                        onClick={() => removeFromFavorites(item.id)}
                        className="flex items-center gap-1 text-[11px] text-muted-foreground hover:text-primary-red transition-colors p-1 cursor-pointer shrink-0"
                        title={t.favorites.remove}
                        aria-label={`${t.favorites.remove} ${item.club}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline font-sans text-[10px] uppercase tracking-wider">
                          {t.favorites.remove}
                        </span>
                      </button>
                    </div>

                    {/* Bottom Row: Price & Quick Add to Bag */}
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-heading text-lg text-charcoal tracking-wide">
                        {formatPrice(item.price)}
                      </span>
                      <AddToBagButton kit={item} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Section: Clear Button & Browse Archive */}
              <div className="border-t border-border bg-[#EFE6D5] p-4 space-y-3">
                <div className="flex items-center gap-2 pt-0.5">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={clearFavorites}
                    className="gap-1.5 text-xs text-muted-foreground hover:text-primary-red hover:border-primary-red/50 cursor-pointer h-10 px-3 uppercase tracking-wider"
                    title={t.favorites.clear}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.favorites.clear}</span>
                  </Button>

                  <Link
                    href="/favorites"
                    onClick={() => setIsOpen(false)}
                    className="flex-1"
                  >
                    <Button
                      variant="primary"
                      size="sm"
                      className="w-full h-10 gap-2 font-sans tracking-widest font-semibold uppercase text-xs"
                    >
                      <span>{t.favorites.viewAll}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground font-sans uppercase tracking-wider pt-1">
                  <Bookmark className="w-3.5 h-3.5 text-vintage-gold" />
                  <span>{t.favorites.savedSeal}</span>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
