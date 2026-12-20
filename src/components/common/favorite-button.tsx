"use client";

import React from "react";
import { Heart } from "lucide-react";
import { useFavorites } from "@/context/favorites-context";
import { useLanguage } from "@/context/language-context";
import { KitItem } from "@/types";
import { cn } from "@/lib/utils";

interface FavoriteButtonProps {
  kit: KitItem;
  className?: string;
}

export function FavoriteButton({ kit, className }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { t } = useLanguage();
  const active = isFavorite(kit.id);

  const label = active
    ? `${t.favorites.removeFromFavorites}: ${kit.club}`
    : `${t.favorites.addToFavorites}: ${kit.club}`;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(kit);
      }}
      aria-pressed={active}
      aria-label={label}
      title={active ? t.favorites.removeFromFavorites : t.favorites.addToFavorites}
      className={cn(
        "group/fav inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-all duration-200 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
        active
          ? "border-primary-red/40 bg-primary-red/10 text-primary-red shadow-xs"
          : "border-border bg-card/90 text-charcoal/70 hover:border-primary-red/50 hover:text-primary-red hover:bg-card",
        className
      )}
    >
      <Heart
        className={cn(
          "h-4 w-4 transition-all duration-200",
          active
            ? "fill-primary-red text-primary-red scale-110"
            : "fill-transparent group-hover/fav:scale-110"
        )}
      />
    </button>
  );
}
