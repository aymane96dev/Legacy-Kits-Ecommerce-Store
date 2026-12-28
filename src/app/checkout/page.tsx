"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  CreditCard,
  Hourglass,
  Landmark,
  Lock,
  MapPin,
  Package,
  Pencil,
  ShieldCheck,
  Smartphone,
  Award,
  X,
} from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { useCart } from "@/context/cart-context";
import { useCurrency } from "@/context/currency-context";

type PaymentTab = "card" | "apple" | "wire";

export default function CheckoutPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const { items, totalPriceInGbp, clearCart } = useCart();
  const { formatPrice } = useCurrency();

  const [shippingMethod, setShippingMethod] = useState<"express" | "pickup">("express");
  const [paymentTab, setPaymentTab] = useState<PaymentTab>("card");
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [shippingAddress, setShippingAddress] = useState("14 Via Brera, 20121 Milano MI, Italy");
  const [addressDraft, setAddressDraft] = useState("14 Via Brera, 20121 Milano MI, Italy");
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [expiryMonth, setExpiryMonth] = useState("08");
  const [expiryYear, setExpiryYear] = useState("2029");
  const [isExpiryPickerOpen, setIsExpiryPickerOpen] = useState(false);
  const expiryPickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isExpiryPickerOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (expiryPickerRef.current && !expiryPickerRef.current.contains(event.target as Node)) {
        setIsExpiryPickerOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isExpiryPickerOpen]);

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login?redirect=/checkout");
    }
  }, [isLoading, user, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-[#F1EDE9] flex items-center justify-center p-6">
        <p className="text-sm font-sans text-[#414844]">Verifying session...</p>
      </div>
    );
  }

  const shippingGbp = shippingMethod === "express" ? 18 : 0;
  const discountGbp = promoApplied ? totalPriceInGbp * 0.1 : 0;
  const finalTotalGbp = Math.max(0, totalPriceInGbp - discountGbp + shippingGbp);

  const handleCompleteOrder = () => {
    setOrderConfirmed(true);
    clearCart();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F1EDE9] text-[#1C1C1A] font-sans antialiased">
      {/* Top Return to Bag Bar */}
      <div className="max-w-7xl w-full mx-auto px-6 lg:px-8 pt-6">
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-wider uppercase text-[#414844] hover:text-[#143728] transition-colors rounded-lg px-2 py-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Bag</span>
        </Link>
      </div>

      {/* Main Checkout Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 lg:px-8 py-10">
        {/* Progress Stepper & Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-[11px] font-semibold tracking-widest uppercase text-[#5E4200] mb-1.5">
              FINAL STEP TO PURCHASE
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-semibold tracking-wide uppercase text-[#1C1C1A] leading-none">
              ARCHIVE CHECKOUT
            </h1>
          </div>

          <nav aria-label="Checkout progress" className="flex items-center gap-3 text-[12px] font-semibold">
            <div className="flex items-center gap-1.5 text-[#163829]">
              <CheckCircle2 className="w-4 h-4" />
              <span>01. Bag</span>
            </div>
            <span className="w-6 h-px bg-[#DCDAD6]" aria-hidden="true" />
            <div className="flex items-center gap-1.5 text-[#163829]">
              <CheckCircle2 className="w-4 h-4" />
              <span>02. Delivery</span>
            </div>
            <span className="w-6 h-px bg-[#DCDAD6]" aria-hidden="true" />
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCF9F5] border border-[#B4995E] text-[#1C1C1A]">
              <span className="w-2 h-2 rounded-full bg-[#143728]" aria-hidden="true" />
              <span>03. Payment</span>
            </div>
          </nav>
        </div>

        {/* 2-Column Checkout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-8 items-start">
          {/* LEFT COLUMN: Delivery & Payment Details */}
          <div className="flex flex-col gap-6">
            {/* Card 1: Shipping Destination & Method */}
            <section className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl p-6 sm:p-7 flex flex-col gap-5 shadow-sm">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-[#143728] text-[#FCF9F5] font-heading text-xs font-semibold flex items-center justify-center">
                  1
                </span>
                <h2 className="font-heading text-lg font-semibold tracking-wide uppercase text-[#1C1C1A]">
                  SHIPPING &amp; ARCHIVAL DISPATCH
                </h2>
              </div>

              <div className="bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg p-4 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#163829] mt-0.5 shrink-0" />
                  <div className="text-[13.5px] leading-relaxed">
                    <p className="font-semibold text-[#1C1C1A]">
                      {user.fullName}
                      <span className="ml-1.5 text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-[#FCF9F5] border border-[#B4995E]/60 text-[#5E4200]">
                        Default
                      </span>
                    </p>
                    <p className="text-[#414844]">{shippingAddress}</p>
                    <p className="text-[#414844] text-[12.5px]">{user.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Edit address"
                  title="Edit address"
                  onClick={() => {
                    setAddressDraft(shippingAddress);
                    setIsAddressModalOpen(true);
                  }}
                  className="group w-8 h-8 rounded-md bg-[#FCF9F5] border border-[#DCDAD6] text-[#163829] hover:bg-[#143728] hover:text-[#FCF9F5] hover:border-[#143728] transition-all duration-200 shadow-sm flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Pencil className="w-4 h-4 transition-transform duration-200 group-hover:-rotate-12" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Delivery method">
                <label
                  className={`cursor-pointer rounded-lg p-4 flex items-start gap-3 transition-colors ${
                    shippingMethod === "express"
                      ? "border-2 border-[#163829] bg-[#F7F4EF]"
                      : "border border-[#DCDAD6] bg-[#FCF9F5] hover:bg-[#F7F4EF]/70"
                  }`}
                >
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === "express"}
                    onChange={() => setShippingMethod("express")}
                    className="mt-0.5 accent-[#163829]"
                  />
                  <div className="flex-1 text-[13px]">
                    <div className="flex items-center justify-between gap-2 font-semibold text-[#1C1C1A]">
                      <span>Archival Express</span>
                      <span className="tabular-nums">{formatPrice(18)}</span>
                    </div>
                    <p className="text-[#414844] text-[12px] mt-0.5">2–3 business days, insured courier</p>
                  </div>
                </label>

                <label
                  className={`cursor-pointer rounded-lg p-4 flex items-start gap-3 transition-colors ${
                    shippingMethod === "pickup"
                      ? "border-2 border-[#163829] bg-[#F7F4EF]"
                      : "border border-[#DCDAD6] bg-[#FCF9F5] hover:bg-[#F7F4EF]/70"
                  }`}
                >
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === "pickup"}
                    onChange={() => setShippingMethod("pickup")}
                    className="mt-0.5 accent-[#163829]"
                  />
                  <div className="flex-1 text-[13px]">
                    <div className="flex items-center justify-between gap-2 font-semibold text-[#1C1C1A]">
                      <span>Private Vault Pickup</span>
                      <span className="text-[#163829]">Free</span>
                    </div>
                    <p className="text-[#414844] text-[12px] mt-0.5">London or Milan gallery collection</p>
                  </div>
                </label>
              </div>

              <div className="flex items-center gap-2.5 text-[12.5px] text-[#5E4200] bg-[#F7F4EF]/70 border border-[#B4995E]/40 rounded-lg px-3.5 py-2.5">
                <Package className="w-4 h-4 shrink-0" />
                <span>Dispatched in acid-free tissue and a custom heritage presentation box.</span>
              </div>
            </section>

            {/* Card 2: Payment Method */}
            <section className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl p-6 sm:p-7 flex flex-col gap-5 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-[#143728] text-[#FCF9F5] font-heading text-xs font-semibold flex items-center justify-center">
                    2
                  </span>
                  <h2 className="font-heading text-lg font-semibold tracking-wide uppercase text-[#1C1C1A]">
                    PAYMENT METHOD
                  </h2>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6E726E]">
                  <span className="px-2 py-0.5 rounded bg-[#F7F4EF] border border-[#DCDAD6] text-[#1C1C1A]">VISA</span>
                  <span className="px-2 py-0.5 rounded bg-[#F7F4EF] border border-[#DCDAD6] text-[#1C1C1A]">MC</span>
                  <span className="px-2 py-0.5 rounded bg-[#F7F4EF] border border-[#DCDAD6] text-[#1C1C1A]">AMEX</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 p-1 rounded-lg bg-[#F7F4EF] border border-[#DCDAD6]" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={paymentTab === "card"}
                  onClick={() => setPaymentTab("card")}
                  className={`py-2 px-3 rounded-md text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    paymentTab === "card"
                      ? "bg-[#FCF9F5] border border-[#DCDAD6] shadow-sm text-[#1C1C1A]"
                      : "text-[#414844] hover:text-[#1C1C1A]"
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-[#163829]" />
                  <span>Card</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={paymentTab === "apple"}
                  onClick={() => setPaymentTab("apple")}
                  className={`py-2 px-3 rounded-md text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    paymentTab === "apple"
                      ? "bg-[#FCF9F5] border border-[#DCDAD6] shadow-sm text-[#1C1C1A]"
                      : "text-[#414844] hover:text-[#1C1C1A]"
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Apple Pay</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={paymentTab === "wire"}
                  onClick={() => setPaymentTab("wire")}
                  className={`py-2 px-3 rounded-md text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    paymentTab === "wire"
                      ? "bg-[#FCF9F5] border border-[#DCDAD6] shadow-sm text-[#1C1C1A]"
                      : "text-[#414844] hover:text-[#1C1C1A]"
                  }`}
                >
                  <Landmark className="w-4 h-4" />
                  <span>Bank Wire</span>
                </button>
              </div>

              {paymentTab === "card" && (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="card-number" className="text-[11px] font-semibold tracking-wider uppercase text-[#1C1C1A]">
                      CARD NUMBER
                    </label>
                    <div className="flex items-center px-3.5 bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg focus-within:bg-white focus-within:border-[#163829]">
                      <CreditCard className="w-4 h-4 text-[#6E726E] shrink-0" />
                      <input
                        id="card-number"
                        type="text"
                        defaultValue="4532 •••• •••• 8841"
                        className="w-full bg-transparent border-0 text-[14px] text-[#1C1C1A] px-2.5 py-3 focus:outline-none tabular-nums"
                      />
                      <span className="text-[11px] font-bold tracking-wider text-[#143728] shrink-0">VISA</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div ref={expiryPickerRef} className="relative flex flex-col gap-1.5">
                      <label htmlFor="card-expiry" className="text-[11px] font-semibold tracking-wider uppercase text-[#1C1C1A]">
                        EXPIRY DATE
                      </label>
                      <div className="flex items-center px-3.5 bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg focus-within:bg-white focus-within:border-[#163829]">
                        <input
                          id="card-expiry"
                          type="text"
                          readOnly
                          value={`${expiryMonth} / ${expiryYear.slice(-2)}`}
                          onClick={() => setIsExpiryPickerOpen((prev) => !prev)}
                          className="w-full bg-transparent border-0 text-[14px] text-[#1C1C1A] py-3 px-0 focus:outline-none tabular-nums cursor-pointer"
                        />
                        <button
                          type="button"
                          aria-label="Toggle expiry date picker"
                          onClick={() => setIsExpiryPickerOpen((prev) => !prev)}
                          className="text-[#6E726E] hover:text-[#163829] transition-colors shrink-0 cursor-pointer p-1"
                        >
                          <Calendar className="w-4 h-4" />
                        </button>
                      </div>

                      {isExpiryPickerOpen && (
                        <div className="absolute left-0 top-full mt-2 z-30 w-64 rounded-xl border border-[#DCDAD6] bg-[#FCF9F5] p-3.5 shadow-lg">
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#414844]">
                              Year
                            </span>
                            <select
                              aria-label="Select expiry year"
                              value={expiryYear}
                              onChange={(e) => setExpiryYear(e.target.value)}
                              className="bg-[#F7F4EF] border border-[#DCDAD6] rounded-md text-xs font-semibold text-[#1C1C1A] px-2.5 py-1.5 focus:outline-none focus:border-[#163829] tabular-nums"
                            >
                              {Array.from({ length: 11 }, (_, i) => String(2026 + i)).map((y) => (
                                <option key={y} value={y}>
                                  {y}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="grid grid-cols-4 gap-1.5">
                            {[
                              { num: "01", label: "Jan" },
                              { num: "02", label: "Feb" },
                              { num: "03", label: "Mar" },
                              { num: "04", label: "Apr" },
                              { num: "05", label: "May" },
                              { num: "06", label: "Jun" },
                              { num: "07", label: "Jul" },
                              { num: "08", label: "Aug" },
                              { num: "09", label: "Sep" },
                              { num: "10", label: "Oct" },
                              { num: "11", label: "Nov" },
                              { num: "12", label: "Dec" },
                            ].map((m) => (
                              <button
                                key={m.num}
                                type="button"
                                onClick={() => {
                                  setExpiryMonth(m.num);
                                  setIsExpiryPickerOpen(false);
                                }}
                                className={`py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                                  expiryMonth === m.num
                                    ? "bg-[#143728] text-[#FCF9F5]"
                                    : "bg-[#F7F4EF] text-[#1C1C1A] hover:bg-[#DDE4DE]"
                                }`}
                              >
                                {m.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="card-cvc" className="text-[11px] font-semibold tracking-wider uppercase text-[#1C1C1A]">
                        CVC / CVV
                      </label>
                      <div className="flex items-center px-3.5 bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg focus-within:bg-white focus-within:border-[#163829]">
                        <input
                          id="card-cvc"
                          type="password"
                          defaultValue="842"
                          maxLength={4}
                          className="w-full bg-transparent border-0 text-[14px] text-[#1C1C1A] py-3 px-0 focus:outline-none tabular-nums"
                        />
                        <Lock className="w-4 h-4 text-[#6E726E] shrink-0" />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="card-name" className="text-[11px] font-semibold tracking-wider uppercase text-[#1C1C1A]">
                      NAME ON CARD
                    </label>
                    <input
                      id="card-name"
                      type="text"
                      defaultValue={user.fullName}
                      className="w-full bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg text-[14px] text-[#1C1C1A] px-3.5 py-3 focus:bg-white focus:border-[#163829] focus:outline-none"
                    />
                  </div>

                  <label className="inline-flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                    <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-[#DCDAD6] accent-[#163829]" />
                    <span className="text-[13px] text-[#414844]">Billing address is the same as my shipping address</span>
                  </label>
                </div>
              )}

              {paymentTab === "apple" && (
                <div className="rounded-lg bg-[#F7F4EF] border border-[#DCDAD6] p-5 text-center text-[13.5px] text-[#414844]">
                  Express Apple Pay authorization will open when you click the purchase button below.
                </div>
              )}

              {paymentTab === "wire" && (
                <div className="rounded-lg bg-[#F7F4EF] border border-[#DCDAD6] p-5 text-[13.5px] text-[#414844]">
                  Reserve your kits for 48 hours while completing an IBAN / SWIFT archival wire transfer.
                </div>
              )}
            </section>
          </div>

          {/* RIGHT COLUMN: Sticky Order Summary & Final Pay CTA */}
          <aside className="lg:sticky lg:top-8 flex flex-col gap-4">
            <section className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl shadow-sm overflow-hidden">
              <div className="h-1 w-full bg-[#143728]" />

              <div className="p-6 sm:p-7 flex flex-col gap-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold tracking-widest uppercase text-[#5E4200] mb-1">
                      FINAL REVIEW
                    </p>
                    <h2 className="font-heading text-2xl font-semibold tracking-wide uppercase text-[#1C1C1A] leading-none">
                      ORDER SUMMARY
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#BA172B]/10 border border-[#BA172B]/20 text-[#BA172B] text-[11px] font-semibold shrink-0">
                    <Hourglass className="w-3.5 h-3.5" />
                    <span>Almost sold out!</span>
                  </span>
                </div>

                {/* Line Items */}
                <div className="flex flex-col gap-3.5 border-y border-[#DCDAD6] py-4">
                  {items.length === 0 ? (
                    <p className="text-[13px] text-[#414844]">Your archive bag is empty.</p>
                  ) : (
                    items.map((item) => (
                      <div key={item.id} className="flex items-center gap-3.5">
                        <div className="relative w-16 h-16 rounded-lg border border-[#DCDAD6] bg-[#F7F4EF] overflow-hidden shrink-0 flex items-center justify-center">
                          {item.imageUrl ? (
                            <img
                              src={item.imageUrl}
                              alt={`${item.club} ${item.season} ${item.type} kit`}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="font-heading text-xs text-[#414844]">
                              {item.season.split("-")[0]}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[13.5px] font-semibold text-[#1C1C1A] truncate">
                            {item.season} {item.club} — {item.type}
                          </p>
                          <p className="text-[12px] text-[#414844]">
                            {item.condition} • Qty {item.quantity}
                          </p>
                        </div>
                        <span className="text-[13.5px] font-semibold text-[#1C1C1A] tabular-nums shrink-0">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))
                  )}
                </div>

                {/* Promo Code */}
                <form
                  className="flex items-stretch gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (promoCode.trim()) setPromoApplied(true);
                  }}
                >
                  <label htmlFor="promo-code" className="sr-only">
                    Vault promo code
                  </label>
                  <input
                    id="promo-code"
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Vault promo or gift code"
                    className="flex-1 bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg text-[13px] text-[#1C1C1A] placeholder-[#6E726E] px-3 py-2 focus:bg-white focus:border-[#163829] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg border border-[#DCDAD6] bg-[#F7F4EF] hover:bg-[#F1EDE9] text-[11.5px] font-semibold tracking-wider uppercase text-[#1C1C1A] transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </form>

                {/* Totals */}
                <div className="flex flex-col gap-2.5 text-[13.5px]">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#1C1C1A]">Subtotal</span>
                    <span className="font-semibold text-[#1C1C1A] tabular-nums">{formatPrice(totalPriceInGbp)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex items-center justify-between">
                      <span className="text-[#414844]">Vault member discount</span>
                      <span className="font-medium text-[#BA172B] tabular-nums">- {formatPrice(discountGbp)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-[#414844]">Shipping</span>
                    <span className="font-medium text-[#1C1C1A] tabular-nums">
                      {shippingGbp === 0 ? "Free" : formatPrice(shippingGbp)}
                    </span>
                  </div>
                  <div className="border-t border-[#DCDAD6] pt-3 mt-1 flex items-baseline justify-between">
                    <span className="text-[14px] font-semibold text-[#1C1C1A]">Total due today</span>
                    <span className="font-heading text-2xl font-semibold tracking-wide text-[#1C1C1A] tabular-nums">
                      {formatPrice(finalTotalGbp)}
                    </span>
                  </div>
                </div>

                {/* Final Buy-Now Action */}
                <button
                  type="button"
                  disabled={items.length === 0 || orderConfirmed}
                  onClick={handleCompleteOrder}
                  className="w-full bg-[#BA172B] hover:bg-[#93001B] disabled:opacity-50 text-white text-xs font-semibold tracking-widest uppercase py-4 px-6 rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  <span>PAY {formatPrice(finalTotalGbp)} &amp; COMPLETE ORDER</span>
                </button>

                {orderConfirmed && (
                  <div className="rounded-lg border border-[#163829]/30 bg-[#DDE4DE]/60 p-4 text-[13px] text-[#163829] flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Order #LK-2026-8419 confirmed</p>
                      <p className="text-[12px] text-[#414844] mt-0.5">
                        Your archival certificates &amp; tracking have been sent to {user.email}.
                      </p>
                    </div>
                  </div>
                )}

                {/* Guarantee & Authenticity Footer */}
                <div className="border-t border-[#DCDAD6] pt-4 flex flex-col gap-2.5 text-[12px] text-[#414844]">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#163829] shrink-0" />
                    <span>12-point authentication certificate included with every kit.</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Award className="w-4 h-4 text-[#5E4200] shrink-0" />
                    <span>Full refund if the item is not as described or not delivered.</span>
                  </div>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </main>

      {/* Edit Shipping Address Modal */}
      {isAddressModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setIsAddressModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-[#DCDAD6] bg-[#FCF9F5] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="font-heading text-lg font-semibold uppercase tracking-wide text-[#1C1C1A]">
                Edit Shipping Address
              </h3>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setIsAddressModalOpen(false)}
                className="w-8 h-8 rounded-md border border-[#DCDAD6] bg-[#F7F4EF] text-[#414844] hover:text-[#1C1C1A] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (addressDraft.trim()) {
                  setShippingAddress(addressDraft.trim());
                }
                setIsAddressModalOpen(false);
              }}
              className="flex flex-col gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="shipping-address-input"
                  className="text-[11px] font-semibold tracking-wider uppercase text-[#1C1C1A]"
                >
                  Delivery Address
                </label>
                <input
                  id="shipping-address-input"
                  type="text"
                  value={addressDraft}
                  onChange={(e) => setAddressDraft(e.target.value)}
                  placeholder="Enter full shipping address"
                  required
                  className="w-full bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg text-[14px] text-[#1C1C1A] px-3.5 py-3 focus:bg-white focus:border-[#163829] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddressModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-[#DCDAD6] bg-[#F7F4EF] hover:bg-[#F1EDE9] text-xs font-semibold uppercase tracking-wider text-[#1C1C1A] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#143728] hover:bg-[#002114] text-xs font-semibold uppercase tracking-wider text-[#FCF9F5] cursor-pointer"
                >
                  Save Address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
