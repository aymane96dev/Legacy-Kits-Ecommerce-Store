"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Heart,
  Package,
  Receipt,
  Search,
  ShoppingBag,
} from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { useCart } from "@/context/cart-context";
import { useCurrency } from "@/context/currency-context";
import { useFavorites } from "@/context/favorites-context";
import { KitItem } from "@/types";

type CategoryFilter = "all" | "national" | "club";

function isNationalKit(kit: KitItem): boolean {
  const era = (kit.era || "").toLowerCase();
  const club = (kit.club || "").toLowerCase();
  return (
    era.includes("world cup") ||
    era.includes("euro") ||
    club.includes("national") ||
    club.includes("brazil") ||
    club.includes("france") ||
    club.includes("england") ||
    club.includes("netherlands") ||
    club.includes("argentina") ||
    club.includes("italy") ||
    club.includes("germany")
  );
}

export default function FavoritesPage() {
  const { user } = useAuth();
  const { items: favorites, removeFromFavorites } = useFavorites();
  const { items: cartItems, addToCart } = useCart();
  const { formatPrice } = useCurrency();

  const [category, setCategory] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const cartIds = useMemo(
    () => new Set(cartItems.map((item) => item.id)),
    [cartItems]
  );

  const counts = useMemo(() => {
    const national = favorites.filter(isNationalKit).length;
    const club = favorites.length - national;
    return { all: favorites.length, national, club };
  }, [favorites]);

  const filteredFavorites = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return favorites.filter((kit) => {
      const nat = isNationalKit(kit);
      if (category === "national" && !nat) return false;
      if (category === "club" && nat) return false;
      if (!q) return true;
      const haystack = `${kit.club} ${kit.season} ${kit.type} ${kit.era} ${kit.condition} ${(kit.features || []).join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [favorites, category, searchQuery]);

  const handleAddAllToBag = () => {
    for (const kit of filteredFavorites) {
      if (!cartIds.has(kit.id)) {
        addToCart(kit);
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F1EDE9] text-[#1C1C1A] font-sans antialiased">
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 lg:px-8 py-8 lg:py-10 flex flex-col gap-7">
        {/* Breadcrumb & Title Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-[#414844]">
              <Link href="/" className="hover:text-[#143728] transition-colors">
                Archive Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#414844]" />
              {user ? (
                <>
                  <Link href="/orders" className="hover:text-[#143728] transition-colors">
                    {user.fullName}
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-[#414844]" />
                </>
              ) : null}
              <span className="font-semibold text-[#1C1C1A]">Favorite Products</span>
            </nav>

            <p className="text-[11px] font-semibold tracking-widest uppercase text-[#5E4200] mt-1">
              PERSONAL SHORTLIST • {favorites.length}{" "}
              {favorites.length === 1 ? "SAVED KIT" : "SAVED KITS"}
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight uppercase text-[#1C1C1A] leading-none">
              SAVED ARCHIVE VAULT
            </h1>
            <p className="text-[14px] text-[#414844] max-w-xl">
              Your curated shortlist of authenticated match-issue and deadstock kits. One-of-one pieces remain available to other collectors until checkout.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/orders"
              className="px-4 py-2.5 rounded-lg border border-[#DCDAD6] bg-[#FCF9F5] hover:bg-[#F7F4EF] text-[12px] font-semibold tracking-wider uppercase text-[#1C1C1A] transition-colors inline-flex items-center gap-2"
            >
              <Receipt className="w-4 h-4 text-[#414844]" />
              <span>Orders History</span>
            </Link>
            <button
              type="button"
              disabled={filteredFavorites.length === 0}
              onClick={handleAddAllToBag}
              className="px-5 py-2.5 rounded-lg bg-[#143728] hover:bg-[#002114] disabled:opacity-50 text-[#FCF9F5] text-[12px] font-semibold tracking-wider uppercase transition-colors inline-flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#ECC070]" />
              <span>Add All to Bag</span>
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <section className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter favorite kits">
            {(
              [
                { key: "all", label: `All Saved (${counts.all})` },
                { key: "national", label: `National Teams (${counts.national})` },
                { key: "club", label: `Club Legends (${counts.club})` },
              ] as const
            ).map((tab) => {
              const active = category === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setCategory(tab.key)}
                  className={`px-3.5 py-1.5 rounded-lg text-[12px] font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
                    active
                      ? "bg-[#143728] text-[#FCF9F5]"
                      : "bg-[#F7F4EF] border border-[#DCDAD6] text-[#414844] hover:text-[#1C1C1A]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#414844] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search saved kits..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#F7F4EF] border border-[#DCDAD6] text-[13px] text-[#1C1C1A] placeholder-[#414844] focus:bg-[#FCF9F5] focus:border-[#143728] focus:outline-none"
            />
          </div>
        </section>

        {/* Saved Kits Grid */}
        {filteredFavorites.length === 0 ? (
          <div className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl p-12 text-center">
            <Heart className="w-8 h-8 text-[#414844] mx-auto mb-2" />
            <p className="font-heading text-xl font-bold uppercase text-[#1C1C1A]">
              {favorites.length === 0 ? "No Saved Kits Yet" : "No Saved Kits Match"}
            </p>
            <p className="text-[13.5px] text-[#414844] mt-1 mb-5">
              Explore the archive to shortlist authenticated match-issue jerseys.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-[#143728] hover:bg-[#002114] text-[#FCF9F5] text-xs font-semibold tracking-widest uppercase py-3 px-5 rounded-lg transition-colors"
            >
              <span>Browse Archive</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredFavorites.map((kit) => {
              const inBag = cartIds.has(kit.id);

              return (
                <article
                  key={kit.id}
                  className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl overflow-hidden shadow-sm flex flex-col"
                >
                  <div className="h-1 w-full bg-[#143728]" />
                  <div className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5 flex-1">
                    {/* Thumbnail + Heart Remove */}
                    <div className="relative w-full sm:w-44 aspect-square rounded-lg bg-[#F7F4EF] border border-[#DCDAD6] overflow-hidden shrink-0">
                      {kit.imageUrl ? (
                        <img
                          src={kit.imageUrl}
                          alt={`${kit.club} ${kit.season}`}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="w-8 h-8 text-[#414844]" />
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => removeFromFavorites(kit.id)}
                        aria-label={`Remove ${kit.club} ${kit.season} from favorites`}
                        title="Remove from favorites"
                        className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#FCF9F5]/95 border border-[#DCDAD6] text-[#BA172B] hover:bg-[#BA172B] hover:text-white transition-colors flex items-center justify-center shadow-sm cursor-pointer"
                      >
                        <Heart className="w-4 h-4 fill-current" />
                      </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex flex-col justify-between gap-4 min-w-0">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10.5px] font-semibold tracking-widest uppercase text-[#5E4200]">
                            {kit.era} • {kit.season}
                          </span>
                          {inBag ? (
                            <span className="text-[11px] font-semibold text-[#143728] bg-[#DDE4DE] border border-[#163829]/25 px-2 py-0.5 rounded-full">
                              In Your Bag
                            </span>
                          ) : (
                            <span className="text-[11px] font-semibold text-[#BA172B] bg-[#BA172B]/10 border border-[#BA172B]/20 px-2 py-0.5 rounded-full">
                              {kit.type}
                            </span>
                          )}
                        </div>
                        <h2 className="font-display text-2xl font-bold uppercase text-[#1C1C1A] leading-tight truncate">
                          {kit.club} ({kit.season})
                        </h2>
                        <p className="text-[13px] text-[#414844]">
                          Condition: {kit.condition}
                        </p>
                        {kit.features && kit.features.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5 mt-1">
                            {kit.features.slice(0, 2).map((feat) => (
                              <span
                                key={feat}
                                className="px-2.5 py-0.5 rounded-md border border-[#DCDAD6] bg-[#F7F4EF] text-[11.5px] font-medium text-[#414844]"
                              >
                                {feat}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* 2-Row Footer */}
                      <div className="border-t border-[#DCDAD6] pt-3.5 flex flex-col gap-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#143728] border border-[#B4995E]/70 whitespace-nowrap">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#ECC070] shrink-0" aria-hidden="true" />
                            <span className="font-heading text-[18px] font-bold text-[#FCF9F5] tabular-nums leading-none">
                              {formatPrice(kit.price)}
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <Link
                            href={`/products/${kit.id}`}
                            className="px-3 py-2 rounded-lg border border-[#DCDAD6] bg-[#FCF9F5] hover:bg-[#F7F4EF] hover:border-[#163829] text-[#163829] text-[11px] font-semibold tracking-wider uppercase inline-flex items-center justify-center gap-1 whitespace-nowrap transition-colors"
                          >
                            <span>More Details</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>

                          {inBag ? (
                            <Link
                              href="/checkout"
                              className="bg-[#143728] hover:bg-[#002114] text-[#FCF9F5] px-3 py-2 rounded-lg text-[11px] font-semibold tracking-wider uppercase inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#ECC070]" />
                              <span>In Bag • Pay</span>
                            </Link>
                          ) : (
                            <button
                              type="button"
                              onClick={() => addToCart(kit)}
                              className="bg-[#0E0E0C] hover:bg-[#143728] text-[#FCF9F5] px-3 py-2 rounded-lg text-[11px] font-semibold tracking-wider uppercase inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
                            >
                              <ShoppingBag className="w-3.5 h-3.5 text-[#ECC070]" />
                              <span>Add to Bag</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
}
