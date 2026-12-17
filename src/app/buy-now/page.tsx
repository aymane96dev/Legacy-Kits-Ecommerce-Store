"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Minus, Plus, ShieldCheck, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useCurrency } from "@/context/currency-context";
import { Button } from "@/components/ui/button";

export default function BuyNowPage() {
  const { items, updateQuantity, removeFromCart, clearCart, totalCount, totalPriceInGbp } =
    useCart();
  const { formatPrice } = useCurrency();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    clearCart();
    setOrderPlaced(true);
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
            Thank you{fullName ? `, ${fullName}` : ""}. Your authenticated vintage kits are being prepared for dispatch.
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
          Buy Now — Order Summary
        </h1>
        <p className="text-sm text-muted-foreground">
          Review your selected vintage kits ({totalCount} {totalCount === 1 ? "item" : "items"}) and complete your order.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card p-12 text-center">
          <ShoppingBag className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
          <h2 className="text-lg font-semibold text-charcoal">Your bag is empty</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Explore our authenticated vintage football shirts to add items to your bag.
          </p>
          <Link href="/products" className="mt-6 inline-block">
            <Button variant="primary">Browse Vintage Kits</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Cart Items Resume */}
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
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-vintage-gold">
                      {item.season} • {item.type}
                    </p>
                    <h3 className="text-base font-semibold text-charcoal">
                      {item.club}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Condition: {item.condition}
                    </p>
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

          {/* Right: Shipping & Totals */}
          <aside className="lg:col-span-5">
            <form
              onSubmit={handlePlaceOrder}
              className="space-y-5 rounded-xl border border-border bg-[#EFE6D5] p-6"
            >
              <h2 className="font-heading text-2xl tracking-wide text-charcoal">
                Dispatch Details
              </h2>

              <div className="space-y-3">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm outline-none focus:border-charcoal"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm outline-none focus:border-charcoal"
                />
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street Address"
                  className="w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm outline-none focus:border-charcoal"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm outline-none focus:border-charcoal"
                  />
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="Postal Code"
                    className="w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm outline-none focus:border-charcoal"
                  />
                </div>
              </div>

              <div className="space-y-2 border-t border-border/80 pt-4 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>Complimentary</span>
                </div>
                <div className="flex items-baseline justify-between pt-1">
                  <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Total
                  </span>
                  <span className="font-heading text-3xl text-charcoal">
                    {formatPrice(totalPriceInGbp)}
                  </span>
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                className="h-11 w-full font-sans text-xs font-semibold uppercase tracking-widest"
              >
                Confirm &amp; Buy Now
              </Button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] font-sans uppercase tracking-wider text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-vintage-gold" />
                <span>Includes Certificate of Authenticity</span>
              </div>
            </form>
          </aside>
        </div>
      )}
    </main>
  );
}
