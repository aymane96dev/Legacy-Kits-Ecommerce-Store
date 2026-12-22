"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import { KitItem } from "@/types";

const STORAGE_KEY = "legacy_kits_favorites";
const EMPTY_FAVORITES: KitItem[] = [];

interface FavoritesContextType {
  items: KitItem[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (kit: KitItem) => void;
  removeFromFavorites: (id: string) => void;
  clearFavorites: () => void;
  totalCount: number;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener("favorites-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("favorites-change", callback);
  };
}

let cachedSnapshot: { raw: string | null; items: KitItem[] } = {
  raw: null,
  items: EMPTY_FAVORITES,
};

function getSnapshot(): KitItem[] {
  if (typeof window === "undefined") return EMPTY_FAVORITES;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedSnapshot.raw) {
      return cachedSnapshot.items;
    }
    if (raw === null) {
      cachedSnapshot = { raw: null, items: EMPTY_FAVORITES };
      return EMPTY_FAVORITES;
    }
    const parsed = JSON.parse(raw);
    const items = Array.isArray(parsed) ? parsed : [];
    cachedSnapshot = { raw, items };
    return items;
  } catch {
    return EMPTY_FAVORITES;
  }
}

function getServerSnapshot(): KitItem[] {
  return EMPTY_FAVORITES;
}

function saveItems(items: KitItem[]) {
  try {
    const serialized = JSON.stringify(items);
    localStorage.setItem(STORAGE_KEY, serialized);
    cachedSnapshot = { raw: serialized, items };
    window.dispatchEvent(new Event("favorites-change"));
  } catch {
    // Ignore storage quota or access errors
  }
}

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const isFavorite = (id: string) => items.some((item) => item.id === id);

  const toggleFavorite = (kit: KitItem) => {
    const current = getSnapshot();
    const exists = current.some((item) => item.id === kit.id);
    const updated = exists
      ? current.filter((item) => item.id !== kit.id)
      : [kit, ...current];
    saveItems(updated);
  };

  const removeFromFavorites = (id: string) => {
    const current = getSnapshot();
    const updated = current.filter((item) => item.id !== id);
    saveItems(updated);
  };

  const clearFavorites = () => {
    saveItems([]);
  };

  const totalCount = items.length;

  return (
    <FavoritesContext.Provider
      value={{
        items,
        isFavorite,
        toggleFavorite,
        removeFromFavorites,
        clearFavorites,
        totalCount,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites(): FavoritesContextType {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}
