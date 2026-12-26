"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import { CartItem, KitItem } from "@/types";

const INITIAL_CART: CartItem[] = [
  {
    id: "lk-001",
    club: "Netherlands National Team",
    season: "1988",
    type: "Home",
    price: 850,
    condition: "Mint Vintage",
    quantity: 1,
  },
  {
    id: "lk-002",
    club: "SSC Napoli",
    season: "1989-1990",
    type: "Away",
    price: 720,
    condition: "Mint Vintage",
    quantity: 1,
  },
];

const STORAGE_KEY = "legacy_kits_cart";

interface CartContextType {
  items: CartItem[];
  addToCart: (kit: KitItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  totalCount: number;
  totalPriceInGbp: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener("cart-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("cart-change", callback);
  };
}

let cachedSnapshot: { raw: string | null; items: CartItem[] } = {
  raw: null,
  items: INITIAL_CART,
};

function getSnapshot(): CartItem[] {
  if (typeof window === "undefined") return INITIAL_CART;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedSnapshot.raw) {
      return cachedSnapshot.items;
    }
    if (raw === null) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_CART));
      cachedSnapshot = { raw: JSON.stringify(INITIAL_CART), items: INITIAL_CART };
      return INITIAL_CART;
    }
    const parsed = JSON.parse(raw);
    const items = Array.isArray(parsed) ? parsed : [];
    cachedSnapshot = { raw, items };
    return items;
  } catch {
    return INITIAL_CART;
  }
}

function getServerSnapshot(): CartItem[] {
  return INITIAL_CART;
}

function saveItems(items: CartItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event("cart-change"));
  } catch {
    // Ignore storage quota or access errors
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const addToCart = (kit: KitItem) => {
    const current = getSnapshot();
    const existingIndex = current.findIndex((item) => item.id === kit.id);

    let updated: CartItem[];
    if (existingIndex > -1) {
      updated = current.map((item, index) =>
        index === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      updated = [
        ...current,
        {
          id: kit.id,
          club: kit.club,
          season: kit.season,
          type: kit.type,
          price: kit.price,
          condition: kit.condition,
          quantity: 1,
          imageUrl: kit.imageUrl,
        },
      ];
    }
    saveItems(updated);
  };

  const removeFromCart = (id: string) => {
    const current = getSnapshot();
    const updated = current.filter((item) => item.id !== id);
    saveItems(updated);
  };

  const updateQuantity = (id: string, delta: number) => {
    const current = getSnapshot();
    const updated = current
      .map((item) => {
        if (item.id === id) {
          const nextQty = item.quantity + delta;
          return nextQty > 0 ? { ...item, quantity: nextQty } : null;
        }
        return item;
      })
      .filter((item): item is CartItem => item !== null);

    saveItems(updated);
  };

  const clearCart = () => {
    saveItems([]);
  };

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPriceInGbp = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalCount,
        totalPriceInGbp,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextType {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
