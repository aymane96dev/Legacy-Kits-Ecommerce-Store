"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, ArrowRight, Package, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useCurrency } from "@/context/currency-context";

interface OrderSummary {
  orderId: number;
  status: string;
  totalGbp: number;
  currency: string;
  items: {
    club: string;
    season: string;
    type: string;
    quantity: number;
    unitPriceGbp: number;
  }[];
}

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const { clearCart } = useCart();
  const { formatPrice } = useCurrency();
  const [order, setOrder] = useState<OrderSummary | null>(null);
  const [loading, setLoading] = useState(Boolean(sessionId));

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;

    fetch(`/api/checkout/session?session_id=${encodeURIComponent(sessionId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: OrderSummary | null) => {
        if (!cancelled && data) {
          setOrder(data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-[#F1EDE9] text-[#1C1C1A] flex items-center justify-center px-6 py-16">
      <div className="max-w-lg w-full bg-white rounded-2xl border border-[#DCDAD6] p-8 md:p-10 shadow-sm text-center">
        <div className="w-14 h-14 rounded-full bg-[#DDE4DE] text-[#143728] flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <p className="text-[11px] font-semibold tracking-widest uppercase text-[#5E4200] mb-2">
          PAYMENT RECEIVED
        </p>
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#1C1C1A] mb-3">
          Thank you for your order
        </h1>
        <p className="text-sm text-[#414844] leading-relaxed mb-6">
          Your payment has been processed. We are preparing your archival
          certificates and insured dispatch details.
        </p>

        <div className="rounded-lg bg-[#F1EDE9] border border-[#DCDAD6] px-4 py-4 mb-6 text-left space-y-3">
          {loading ? (
            <p className="text-xs text-[#414844]">Loading order summary...</p>
          ) : order ? (
            <>
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-wider text-[#414844] font-semibold">
                  Order Number
                </span>
                <span className="font-mono font-semibold text-[#1C1C1A]">
                  #LK-{String(order.orderId).padStart(4, "0")}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-wider text-[#414844] font-semibold">
                  Total Paid
                </span>
                <span className="font-semibold text-[#1C1C1A]">
                  {formatPrice(order.totalGbp)}
                </span>
              </div>

              {order.items.length > 0 && (
                <div className="border-t border-[#DCDAD6] pt-2.5 space-y-1.5">
                  {order.items.map((item, idx) => (
                    <div
                      key={`${item.club}-${idx}`}
                      className="flex items-center justify-between text-xs text-[#1C1C1A]"
                    >
                      <span className="truncate pr-2">
                        {item.quantity}x {item.club} ({item.season} {item.type})
                      </span>
                      <span className="shrink-0 font-medium">
                        {formatPrice(item.unitPriceGbp * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="border-t border-[#DCDAD6] pt-2.5 flex items-center gap-2 text-xs text-[#143728]">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>
                  Insured dispatch within 1–2 business days • Archival certificates included
                </span>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-3 text-xs text-[#414844]">
              <Package className="w-4 h-4 text-[#143728] shrink-0" />
              <span>
                Your order is confirmed. Insured dispatch within 1–2 business days
                with archival certificates included.
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 bg-[#143728] hover:bg-[#1E4D38] text-white text-xs font-semibold tracking-widest uppercase py-3.5 px-6 rounded-lg transition-colors"
          >
            <span>Continue Browsing</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-transparent hover:bg-[#F1EDE9] border border-[#DCDAD6] text-[#1C1C1A] text-xs font-semibold tracking-widest uppercase py-3.5 px-6 rounded-lg transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F1EDE9] flex items-center justify-center p-6">
          <p className="text-sm text-[#414844]">Loading confirmation...</p>
        </div>
      }
    >
      <CheckoutSuccessContent />
    </Suspense>
  );
}
