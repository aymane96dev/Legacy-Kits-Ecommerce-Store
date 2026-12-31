"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ShoppingCart, Plus, Minus, Trash2, X, ArrowRight, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useCurrency } from "@/context/currency-context";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CartDropdown() {
  const { items, updateQuantity, removeFromCart, clearCart, totalCount, totalPriceInGbp } =
    useCart();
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
      {/* Shopping Cart Icon Trigger Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "relative h-10 w-10 text-charcoal hover:text-primary-red transition-all cursor-pointer rounded-none border border-transparent focus:outline-none focus:border-border",
          isOpen && "text-primary-red bg-vintage-gold/10 border-border/80"
        )}
        aria-label={t.cart.title}
        aria-expanded={isOpen}
      >
        <ShoppingCart className="w-5 h-5 text-charcoal hover:text-primary-red transition-colors" />

        {/* Counter Badge */}
        {totalCount > 0 && (
          <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-4 h-4 px-1 rounded-full bg-primary-red text-cream text-[10px] font-bold shadow-xs transition-transform transform scale-100">
            {totalCount}
          </span>
        )}
      </Button>

      {/* Modern Styled Dropdown Menu */}
      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-[340px] sm:w-[410px] bg-card border border-border shadow-2xl z-50 animate-in fade-in-0 zoom-in-95 duration-150 backdrop-blur-md overflow-hidden"
          role="dialog"
          aria-label={t.cart.title}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#EFE6D5] border-b border-border/80">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rotate-45 bg-vintage-gold" />
              <h3 className="font-heading text-lg tracking-wider text-charcoal">
                {t.cart.title} ({totalCount}{" "}
                {totalCount === 1 ? t.cart.relicSingular : t.cart.relicPlural})
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 text-muted-foreground hover:text-charcoal cursor-pointer transition-colors"
              aria-label="Close cart"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Cart Items List */}
          {items.length === 0 ? (
            <div className="py-12 px-6 text-center space-y-3">
              <div className="w-12 h-12 mx-auto border border-dashed border-vintage-gold/60 flex items-center justify-center text-vintage-gold">
                <ShoppingCart className="w-6 h-6 opacity-60" />
              </div>
              <p className="font-heading text-xl text-charcoal tracking-wide">
                {t.cart.emptyTitle}
              </p>
              <p className="text-xs text-muted-foreground font-sans leading-relaxed max-w-xs mx-auto">
                {t.cart.emptyDesc}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="mt-2 text-xs"
              >
                {t.cart.explore}
              </Button>
            </div>
          ) : (
            <>
              <div className="max-h-[310px] overflow-y-auto divide-y divide-border/60 p-1">
                {items.map((item) => {
                  const itemSubtotal = item.price * item.quantity;
                  return (
                    <div
                      key={item.id}
                      className="p-3.5 hover:bg-background/60 transition-colors space-y-2.5"
                    >
                      {/* Top Row: Preview Image, Title, Season & Remove Button */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="w-14 h-18 sm:w-16 sm:h-20 shrink-0 overflow-hidden border border-border bg-[#EAE0CD] flex items-center justify-center">
                            {item.imageUrl ? (
                              <img
                                src={item.imageUrl}
                                alt={`${item.club} ${item.season} ${item.type} kit`}
                                className="w-full h-full object-cover object-center"
                              />
                            ) : (
                              <span className="font-heading text-xs text-charcoal/40 text-center px-1">
                                {item.season.split("-")[0]}
                              </span>
                            )}
                          </div>

                          <div className="min-w-0">
                            <h4 className="font-heading text-base text-charcoal leading-tight truncate">
                              {item.club}
                            </h4>
                            <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                              <span className="text-[11px] font-sans text-muted-foreground">
                                {item.season} • {item.type}
                              </span>
                              <span className="text-[9px] uppercase px-1.5 py-0.2 bg-vintage-gold/20 text-[#6E5528] border border-vintage-gold/40 font-semibold">
                                {item.condition}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Side Remove Button */}
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="flex items-center gap-1 text-[11px] text-muted-foreground hover:text-primary-red transition-colors p-1 cursor-pointer shrink-0"
                          title={t.cart.remove}
                          aria-label={`${t.cart.remove} ${item.club}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline font-sans text-[10px] uppercase tracking-wider">
                            {t.cart.remove}
                          </span>
                        </button>
                      </div>

                      {/* Bottom Row: Quantity incrementer & Individual Item Price Calculation */}
                      <div className="flex items-center justify-between pt-1">
                        {/* Incrementable quantity controller with (-) and (+) */}
                        <div className="flex items-center border border-border bg-card">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-7 h-7 flex items-center justify-center text-charcoal hover:bg-vintage-gold/20 hover:text-primary-red transition-colors cursor-pointer disabled:opacity-30"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold font-sans text-charcoal select-none">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-7 h-7 flex items-center justify-center text-charcoal hover:bg-vintage-gold/20 hover:text-primary-red transition-colors cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Price calculation for this item */}
                        <div className="text-right">
                          <span className="text-[10px] text-muted-foreground font-sans block">
                            @ {formatPrice(item.price)} {t.cart.each}
                          </span>
                          <span className="font-heading text-lg text-charcoal tracking-wide">
                            {formatPrice(itemSubtotal)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Section: Clear Button, Overall Price & Checkout */}
              <div className="border-t border-border bg-[#EFE6D5] p-4 space-y-3">
                {/* Overall Total Calculation */}
                <div className="flex items-baseline justify-between border-b border-border/80 pb-2.5">
                  <span className="font-sans text-xs uppercase tracking-widest text-muted-foreground font-semibold">
                    {t.cart.overallTotal}
                  </span>
                  <div className="text-right">
                    <span className="font-heading text-2xl text-charcoal leading-none block">
                      {formatPrice(totalPriceInGbp)}
                    </span>
                    <span className="text-[10px] font-sans text-vintage-gold font-medium">
                      {t.cart.authSeal}
                    </span>
                  </div>
                </div>

                {/* Bottom Actions: Clear Button & Checkout */}
                <div className="flex items-center gap-2 pt-0.5">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={clearCart}
                    className="gap-1.5 text-xs text-muted-foreground hover:text-primary-red hover:border-primary-red/50 cursor-pointer h-10 px-3 uppercase tracking-wider"
                    title={t.cart.clear}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.cart.clear}</span>
                  </Button>

                  <Link
                    href="/checkout"
                    onClick={() => setIsOpen(false)}
                    className="flex-1"
                  >
                    <Button
                      variant="primary"
                      size="sm"
                      className="w-full h-10 gap-2 font-sans tracking-widest font-semibold uppercase text-xs"
                    >
                      <span>{t.cart.checkout}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground font-sans uppercase tracking-wider pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-vintage-gold" />
                  <span>{t.cart.complimentaryDispatch}</span>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
