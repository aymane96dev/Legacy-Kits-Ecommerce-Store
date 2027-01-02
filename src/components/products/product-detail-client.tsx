"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronRight,
  Hourglass,
  Minus,
  Plus,
  ShoppingBag,
  Zap,
} from "lucide-react";
import { KitItem } from "@/types";
import { useCart } from "@/context/cart-context";
import { useCurrency } from "@/context/currency-context";
import { useAuth } from "@/context/auth-context";
import { PriceDisplay } from "@/components/common/price-display";

export interface ProductVariantInventory {
  quantityAvailable: number;
  quantityReserved: number;
  reorderLevel: number;
}

export interface ProductVariantItem {
  id: string;
  sku: string;
  size: string;
  color: string;
  price: number;
  compareAtPrice: number | null;
  isActive: boolean;
  inventory?: ProductVariantInventory | null;
}

interface ProductDetailClientProps {
  kit: KitItem & { stock: number };
  variants?: ProductVariantItem[];
  relatedKits: KitItem[];
}

const SIZES = [
  { label: "S", measure: 'Pit-to-pit: 19.5" • Length: 27.5"' },
  { label: "M", measure: 'Pit-to-pit: 20.5" • Length: 28.2"' },
  { label: "L", measure: 'Pit-to-pit: 21.5" • Length: 29.0"' },
  { label: "XL", measure: 'Pit-to-pit: 22.5" • Length: 29.8"' },
];

export function ProductDetailClient({ kit, variants = [], relatedKits }: ProductDetailClientProps) {
  const router = useRouter();
  const { items, addToCart, updateQuantity } = useCart();
  const { formatPrice } = useCurrency();
  const { user } = useAuth();

  const isVariantInStock = (v: ProductVariantItem) =>
    v.isActive && Boolean(v.inventory && v.inventory.quantityAvailable > 0);
  const activeVariants = variants.filter(isVariantInStock);
  const defaultVariant = activeVariants[0] ?? variants[0] ?? null;
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    defaultVariant?.id ?? null
  );
  const [selectedSize, setSelectedSize] = useState(defaultVariant?.size ?? "L");
  const [addedFeedback, setAddedFeedback] = useState(false);

  const selectedVariant =
    variants.find((v) => v.id === selectedVariantId) ?? defaultVariant;
  const displayPrice = selectedVariant ? selectedVariant.price : kit.price;
  const displayCompareAtPrice = selectedVariant?.compareAtPrice ?? null;
  const selectedInventory = selectedVariant?.inventory ?? null;
  const availableUnits = selectedInventory
    ? selectedInventory.quantityAvailable
    : variants.length > 0
      ? 0
      : kit.stock;
  const isOutOfStock =
    (variants.length > 0 && activeVariants.length === 0) || availableUnits <= 0;
  const cartQuantity = items.find((item) => item.id === kit.id)?.quantity ?? 0;
  const isLowStock =
    selectedInventory !== null &&
    availableUnits > 0 &&
    availableUnits <= selectedInventory.reorderLevel;

  const currentMeasure =
    SIZES.find((s) => s.label === (selectedVariant?.size ?? selectedSize))?.measure ??
    SIZES[2].measure;

  const handleAddToBag = () => {
    addToCart({
      ...kit,
      price: displayPrice,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleBuyNow = () => {
    addToCart({
      ...kit,
      price: displayPrice,
    });
    if (!user) {
      router.push("/login?redirect=/checkout");
      return;
    }
    router.push("/checkout");
  };

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-6 lg:px-8 py-8 lg:py-10 bg-[#F1EDE9] text-[#1C1C1A] font-sans antialiased">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-[#414844] mb-6">
        <Link href="/" className="hover:text-[#143728] transition-colors">
          Archive Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#6E726E]" />
        <Link href="/products" className="hover:text-[#143728] transition-colors">
          Archive Catalog
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#6E726E]" />
        <span className="font-semibold text-[#1C1C1A]">
          {kit.club} ({kit.season}) — {kit.condition}
        </span>
      </nav>

      {/* 2-Column Product Showcase */}
      <section className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-10 items-start">
        {/* LEFT: Archival Photography */}
        <div className="flex flex-col gap-4">
          <div className="relative bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl p-5 sm:p-8 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F4EF] border border-[#B4995E]/60 text-[11px] font-semibold tracking-wider uppercase text-[#5E4200]">
                <Award className="w-3.5 h-3.5" />
                Vault Certified • #LK-{kit.id.padStart(4, "0")}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#BA172B]/10 border border-[#BA172B]/25 text-[11px] font-semibold text-[#BA172B]">
                <Hourglass className="w-3.5 h-3.5" />
                {isOutOfStock
                  ? "0 units in stock • Out of Stock"
                  : `${availableUnits} ${availableUnits === 1 ? "unit" : "units"} in stock${isLowStock ? " • Low Stock" : ""}`}
              </span>
            </div>

            <div className="aspect-square w-full rounded-lg bg-[#F7F4EF] border border-[#DCDAD6] overflow-hidden flex items-center justify-center">
              {kit.imageUrl ? (
                <img
                  src={kit.imageUrl}
                  alt={`${kit.club} ${kit.season} ${kit.type} kit`}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-center p-6">
                  <span className="font-heading text-6xl text-[#1C1C1A]/20">
                    {kit.season.split("-")[0]}
                  </span>
                  <span className="font-heading text-2xl text-[#1C1C1A] tracking-widest mt-2">
                    {kit.club}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#6E726E] mt-1">
                    {kit.type}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT: Archival Specification & Purchase Card */}
        <div className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl overflow-hidden shadow-sm">
          <div className="h-1.5 w-full bg-[#143728]" />
          <div className="p-6 sm:p-7 flex flex-col gap-5">
            {/* Header & Heritage Price Badge */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <p className="text-[11px] font-semibold tracking-widest uppercase text-[#5E4200]">
                  {kit.era} ARCHIVE • {kit.season}
                </p>
                <h1 className="font-heading text-3xl sm:text-[34px] font-bold tracking-tight uppercase text-[#1C1C1A] leading-none">
                  {kit.club} ({kit.season})
                </h1>
                <p className="text-[13.5px] text-[#414844] mt-1">
                  Condition: {kit.condition} • {kit.type}
                </p>
              </div>

              <div className="flex flex-col items-end gap-1">
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-lg bg-[#143728] border border-[#B4995E]/70 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ECC070] shrink-0" aria-hidden="true" />
                  <PriceDisplay
                    amountInGbp={displayPrice}
                    className="font-heading text-[24px] font-bold tracking-wide text-[#FCF9F5] tabular-nums leading-none"
                  />
                  {displayCompareAtPrice && displayCompareAtPrice > displayPrice && (
                    <span className="ml-2 text-xs text-[#FCF9F5]/65 line-through tabular-nums">
                      {formatPrice(displayCompareAtPrice)}
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-[#414844]">Insured archival dispatch included</span>
              </div>
            </div>

            <p className="text-[14.5px] leading-relaxed text-[#414844]">
              {kit.provenance}
            </p>

            {/* Archival Story */}
            {kit.story && (
              <div className="bg-[#F7F4EF] border border-[#DCDAD6] rounded-xl p-4 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[#5E4200]">
                  <BookOpen className="w-4 h-4" />
                  <span className="text-[11px] font-semibold tracking-widest uppercase">Archival Story</span>
                </div>
                <p className="text-[13.5px] leading-relaxed text-[#414844]">
                  {kit.story}
                </p>
              </div>
            )}

            {/* Era / Attribute Tags */}
            <div className="flex flex-wrap items-center gap-2">
              {kit.features.map((feat) => (
                <span
                  key={feat}
                  className="px-3 py-1 rounded-md border border-[#DCDAD6] bg-[#F7F4EF] text-[12px] font-medium text-[#414844]"
                >
                  {feat}
                </span>
              ))}
            </div>

            {/* Variant / Size Selector */}
            <div className="flex flex-col gap-2.5 border-t border-[#DCDAD6] pt-4">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="font-semibold uppercase tracking-wider text-[#1C1C1A]">
                  {variants.length > 0 ? "Select Archive Variant" : "Select Archive Size"}
                </span>
                <span className="text-[#414844] tabular-nums">{currentMeasure}</span>
              </div>
              {variants.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5" role="radiogroup" aria-label="Archive kit variants">
                  {variants.map((variant) => {
                    const isSelected = selectedVariant?.id === variant.id;
                    const canSelect = isVariantInStock(variant);
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        disabled={!canSelect}
                        onClick={() => {
                          setSelectedVariantId(variant.id);
                          setSelectedSize(variant.size);
                        }}
                        className={`p-3 rounded-lg text-left transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                          isSelected
                            ? "border-2 border-[#143728] bg-[#143728] text-[#FCF9F5]"
                            : "border border-[#DCDAD6] bg-[#FCF9F5] hover:bg-[#F7F4EF] text-[#1C1C1A]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13px] font-bold">{variant.size}</span>
                          <span
                            className={`text-[12px] font-semibold tabular-nums ${
                              isSelected ? "text-[#ECC070]" : "text-[#143728]"
                            }`}
                          >
                            {formatPrice(variant.price)}
                          </span>
                        </div>
                        <p
                          className={`mt-0.5 text-[11px] font-medium truncate ${
                            isSelected ? "text-[#FCF9F5]/85" : "text-[#414844]"
                          }`}
                        >
                          {variant.color}
                        </p>
                        <p
                          className={`mt-1 text-[10px] font-mono tracking-wide truncate ${
                            isSelected ? "text-[#FCF9F5]/65" : "text-[#6E726E]"
                          }`}
                        >
                          {variant.sku}
                        </p>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-2.5" role="radiogroup" aria-label="Archive kit size">
                  {SIZES.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setSelectedSize(s.label)}
                      className={`py-2.5 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer ${
                        selectedSize === s.label
                          ? "border-2 border-[#143728] bg-[#143728] text-[#FCF9F5]"
                          : "border border-[#DCDAD6] bg-[#FCF9F5] hover:bg-[#F7F4EF] text-[#1C1C1A]"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              )}
              {variants.some((v) => v.inventory) && (
                <div className="mt-1 flex items-start gap-2.5 rounded-xl border border-[#143728]/20 bg-[#FCF9F5] px-3.5 py-2.5 shadow-sm">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#143728]" aria-hidden="true" />
                  <p className="text-[12px] leading-relaxed text-[#414844]">
                    <span className="font-semibold text-[#1C1C1A]">Live Vault Stock: </span>
                    {variants
                      .filter((v) => v.inventory && v.inventory.quantityAvailable > 0)
                      .map(
                        (v) =>
                          `Size ${v.size}: ${v.inventory!.quantityAvailable} ${
                            v.inventory!.quantityAvailable === 1 ? "unit" : "units"
                          } in stock`
                      )
                      .join(" • ") || "All variants currently out of stock"}
                  </p>
                </div>
              )}
            </div>

            {/* Primary Actions */}
            {selectedInventory && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#DCDAD6] bg-[#F7F4EF] px-3.5 py-2.5 text-[12px] text-[#414844]">
                <span>
                  Available: <strong className="text-[#1C1C1A]">{selectedInventory.quantityAvailable}</strong>
                </span>
                <span>
                  Reserved: <strong className="text-[#1C1C1A]">{selectedInventory.quantityReserved}</strong>
                </span>
                <span>
                  Reorder Threshold: <strong className="text-[#1C1C1A]">{selectedInventory.reorderLevel}</strong>
                </span>
              </div>
            )}

            {/* Cart Quantity Counter */}
            <div className="flex items-center justify-between rounded-lg border border-[#DCDAD6] bg-[#FCF9F5] px-4 py-2.5">
              <span className="text-[12px] font-semibold uppercase tracking-wider text-[#1C1C1A]">
                In Your Bag
              </span>
              <div className="inline-flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Decrease quantity in bag"
                  disabled={cartQuantity <= 0}
                  onClick={() => updateQuantity(kit.id, -1)}
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-[#DCDAD6] bg-[#F7F4EF] text-[#1C1C1A] transition-colors hover:bg-[#143728] hover:text-[#FCF9F5] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span
                  aria-live="polite"
                  className="min-w-[1.5rem] text-center text-[14px] font-bold tabular-nums text-[#1C1C1A]"
                >
                  {cartQuantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity in bag"
                  disabled={isOutOfStock || cartQuantity >= availableUnits}
                  onClick={() => addToCart({ ...kit, price: displayPrice })}
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-[#DCDAD6] bg-[#F7F4EF] text-[#1C1C1A] transition-colors hover:bg-[#143728] hover:text-[#FCF9F5] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch gap-3 pt-1">
              <button
                type="button"
                disabled={isOutOfStock}
                onClick={handleAddToBag}
                className="flex-1 bg-[#0E0E0C] hover:bg-[#143728] disabled:opacity-50 disabled:cursor-not-allowed text-[#FCF9F5] px-5 py-3.5 rounded-lg text-[12px] font-semibold tracking-widest uppercase inline-flex items-center justify-center gap-2.5 shadow-sm transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#ECC070]" />
                <span>{isOutOfStock ? "Out of Stock" : addedFeedback ? "Added to Bag" : "Add to Bag"}</span>
              </button>
              <button
                type="button"
                disabled={isOutOfStock}
                onClick={handleBuyNow}
                className="flex-1 bg-[#BA172B] hover:bg-[#93001B] disabled:opacity-50 disabled:cursor-not-allowed text-white px-5 py-3.5 rounded-lg text-[12px] font-semibold tracking-widest uppercase inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                <span>Buy Now</span>
              </button>
            </div>

            {/* 12-Point Provenance Specs */}
            <div className="border-t border-[#DCDAD6] pt-4 grid grid-cols-2 gap-3 text-[12px]">
              <div className="bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg p-3">
                <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#414844]">Era</p>
                <p className="font-semibold text-[#1C1C1A] mt-0.5">{kit.era}</p>
              </div>
              <div className="bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg p-3">
                <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#414844]">
                  Authentication
                </p>
                <p className="font-semibold text-[#1C1C1A] mt-0.5">12-Point Verified</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Archival Kits */}
      {relatedKits.length > 0 && (
        <section className="mt-14 pt-10 border-t border-[#DCDAD6]">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-[11px] font-semibold tracking-widest uppercase text-[#5E4200] mb-1">
                CURATED FROM THE VAULT
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight uppercase text-[#1C1C1A]">
                COMPANION ARCHIVAL KITS
              </h2>
            </div>
            <Link
              href="/products"
              className="text-[12px] font-semibold tracking-wider uppercase text-[#163829] hover:text-[#002114] inline-flex items-center gap-1.5"
            >
              <span>View Full Archive</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedKits.map((rel) => (
              <article
                key={rel.id}
                className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl p-5 flex flex-col sm:flex-row items-stretch gap-5 shadow-sm"
              >
                <div className="w-full sm:w-40 aspect-square rounded-lg bg-[#F7F4EF] border border-[#DCDAD6] overflow-hidden shrink-0 flex items-center justify-center">
                  {rel.imageUrl ? (
                    <img
                      src={rel.imageUrl}
                      alt={`${rel.club} ${rel.season} ${rel.type} kit`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="font-heading text-xl text-[#1C1C1A]/30">{rel.season}</span>
                  )}
                </div>
                <div className="flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider uppercase text-[#5E4200]">
                      {rel.era} • {rel.season}
                    </p>
                    <h3 className="font-heading text-xl font-bold uppercase text-[#1C1C1A] mt-0.5">
                      {rel.club} — {rel.type}
                    </h3>
                    <p className="text-[13px] text-[#414844] mt-1">{rel.condition}</p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#DCDAD6]">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#143728] border border-[#B4995E]/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ECC070] shrink-0" aria-hidden="true" />
                      <span className="font-heading text-[17px] font-bold text-[#FCF9F5] tabular-nums leading-none">
                        {formatPrice(rel.price)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/products/${rel.id}`}
                        className="px-3 py-2 rounded-lg border border-[#DCDAD6] bg-[#FCF9F5] hover:bg-[#F7F4EF] hover:border-[#163829] text-[#163829] text-[11px] font-semibold tracking-wider uppercase inline-flex items-center gap-1 transition-colors"
                      >
                        <span>More Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => addToCart(rel)}
                        className="bg-[#0E0E0C] hover:bg-[#143728] text-[#FCF9F5] px-3.5 py-2 rounded-lg text-[11px] font-semibold tracking-wider uppercase inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-[#ECC070]" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
