"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { useLanguage } from "@/context/language-context";
import { KitItem } from "@/types";
import { ShoppingBag, Check } from "lucide-react";

export function AddToBagButton({ kit }: { kit: KitItem & { inStock?: boolean } }) {
  const { addToCart } = useCart();
  const { t } = useLanguage();
  const [added, setAdded] = useState(false);
  const isOutOfStock = kit.inStock === false;

  const handleAdd = () => {
    if (isOutOfStock) return;
    addToCart(kit);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <Button
      variant="charcoal"
      size="sm"
      disabled={isOutOfStock}
      onClick={handleAdd}
      className="gap-1.5 active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
      aria-label={`${t.cart.addToBag} ${kit.club}`}
    >
      {isOutOfStock ? (
        <span>Out of Stock</span>
      ) : added ? (
        <>
          <Check className="w-3.5 h-3.5 text-vintage-gold" />
          <span className="text-vintage-gold">{t.cart.reserved}</span>
        </>
      ) : (
        <>
          <ShoppingBag className="w-3.5 h-3.5 text-vintage-gold" />
          <span>{t.cart.addToBag}</span>
        </>
      )}
    </Button>
  );
}
