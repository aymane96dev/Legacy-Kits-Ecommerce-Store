"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Hourglass,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useCurrency } from "@/context/currency-context";
import { useAuth } from "@/context/auth-context";
import { Button } from "@/components/ui/button";

export default function CartPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { items, updateQuantity, removeFromCart, clearCart, totalCount, totalPriceInGbp } =
    useCart();
  const { formatPrice } = useCurrency();

  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleCheckout = () => {
    if (items.length === 0) return;
    if (!user) {
      router.push("/login?redirect=/checkout");
      return;
    }
    router.push("/checkout");
  };

  if (orderPlaced) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-card p-10 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="font-heading text-4xl tracking-wider text-charcoal">
            Order Confirmed
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Thank you. Your authenticated vintage kits are being prepared for dispatch.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/products">
              <Button variant="primary">Continue Browsing</Button>
            </Link>
            <Link href="/">
              <Button variant="outline">Back to Home</Button>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-2 border-b border-border pb-6">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-muted-foreground hover:text-charcoal"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Archive
        </Link>
        <h1 className="font-heading text-4xl tracking-wider text-charcoal sm:text-5xl">
          Shopping Cart
        </h1>
        <p className="text-sm text-muted-foreground">
          Review your selected vintage kits ({totalCount}{" "}
          {totalCount === 1 ? "item" : "items"}) in your cart before proceeding to checkout.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card p-12 text-center">
          <ShoppingBag className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
          <h2 className="text-lg font-semibold text-charcoal">Your cart is empty</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Explore our authenticated vintage football shirts to add items to your cart.
          </p>
          <Link href="/products" className="mt-6 inline-block">
            <Button variant="primary">Browse Vintage Kits</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Cart Items */}
          <section className="space-y-4 lg:col-span-7">
            <h2 className="font-heading text-2xl tracking-wide text-charcoal">
              Selected Kits
            </h2>
            <div className="divide-y divide-border rounded-xl border border-border bg-card">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-16 h-20 sm:w-20 sm:h-24 shrink-0 overflow-hidden rounded-md border border-border bg-[#EAE0CD] flex items-center justify-center">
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
                      <p className="text-xs font-semibold uppercase tracking-wider text-vintage-gold">
                        {item.season} • {item.type}
                      </p>
                      <h3 className="text-base font-semibold text-charcoal truncate">
                        {item.club}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Condition: {item.condition}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="flex items-center rounded-md border border-border">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-2 text-muted-foreground hover:text-charcoal"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-8 text-center text-sm font-medium">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-2 text-muted-foreground hover:text-charcoal"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="min-w-20 text-right font-heading text-xl text-charcoal">
                      {formatPrice(item.price * item.quantity)}
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="p-1.5 text-muted-foreground hover:text-primary-red"
                      aria-label={`Remove ${item.club}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Right: Summary & Buyer Protection */}
          <aside className="space-y-4 lg:col-span-5">
            {/* Summary Card */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-xs space-y-5">
              <h2 className="font-sans text-xl font-bold text-charcoal">
                Summary
              </h2>

              {/* Item Thumbnails */}
              <div className="flex flex-wrap gap-2.5">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="relative h-16 w-16 overflow-hidden rounded-lg border border-border bg-[#F7F4EF]"
                    title={item.club}
                  >
                    <div className="flex h-full w-full items-center justify-center p-1 text-center text-[10px] font-semibold leading-tight text-charcoal">
                      {item.club}
                    </div>
                    <span className="absolute inset-x-0 bottom-0 bg-black/70 py-0.5 text-center text-[9px] font-medium text-white">
                      {item.quantity === 1 ? "Only 1 left" : `Qty: ${item.quantity}`}
                    </span>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Items total</span>
                  <span>{formatPrice(totalPriceInGbp)}</span>
                </div>
                <div className="flex items-center justify-between font-semibold text-charcoal">
                  <span>Subtotal</span>
                  <span>{formatPrice(totalPriceInGbp)}</span>
                </div>
                <div className="flex items-center justify-between text-charcoal">
                  <span className="font-semibold">Shipping</span>
                  <span className="font-medium text-emerald-700">Complimentary</span>
                </div>
                <div className="flex items-baseline justify-between border-t border-border pt-3">
                  <span className="text-base font-bold text-charcoal">
                    Estimated total
                  </span>
                  <span className="text-2xl font-bold text-charcoal">
                    {formatPrice(totalPriceInGbp)}
                  </span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                type="button"
                onClick={handleCheckout}
                className="w-full rounded-full bg-[#BA172B] hover:bg-[#93001B] active:scale-[0.995] px-6 py-0.5 text-center text-white shadow-sm transition-all"
              >
                <div className="text-sm font-bold">
                  Checkout ({totalCount})
                </div>
                <div className="mt-0.5 flex items-center justify-center gap-1 text-[11px] font-medium text-white/90">
                  <Hourglass className="h-3 w-3" />
                  <span>Almost sold out!</span>
                </div>
              </button>
            </div>

            {/* Pay With & Buyer Protection Card */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-xs space-y-5">
              <div className="space-y-3">
                <h3 className="font-sans text-base font-bold text-charcoal">
                  Pay with
                </h3>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { name: "Visa", src: "/images/payments/Visa.png" },
                    { name: "MasterCard", src: "/images/payments/MasterCard.png" },
                    { name: "UnionPay", src: "/images/payments/UnionPay.png" },
                    { name: "JCB", src: "/images/payments/JCB.png" },
                    { name: "American Express", src: "/images/payments/AmericanExpress.png" },
                  ].map((brand) => (
                    <img
                      key={brand.name}
                      src={brand.src}
                      alt={brand.name}
                      className="h-7 w-auto rounded border border-border bg-white object-contain p-0.5"
                    />
                  ))}
                </div>
              </div>

              <div className="border-t border-border pt-4 space-y-2">
                <h3 className="font-sans text-base font-bold text-charcoal">
                  Buyer protection
                </h3>
                <div className="flex items-start gap-2.5 text-xs text-muted-foreground leading-relaxed">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    Get a full refund if the item is not as described or not delivered
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
