"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  Package,
  Search,
  ShieldCheck,
  Truck,
  XCircle,
} from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { useCurrency } from "@/context/currency-context";

interface OrderItemRecord {
  id: number;
  quantity: number;
  unitPriceGbp: number;
  product: {
    id: number;
    slug: string;
    club: string;
    season: string;
    type: string;
    era: string;
    condition: string;
    imageUrl: string | null;
  };
}

interface ShippingRecord {
  id: number;
  status: string;
  carrier: string | null;
  trackingNumber: string | null;
  trackingUrl: string | null;
  shippedAt: string | null;
  deliveredAt: string | null;
}

interface OrderRecord {
  id: number;
  status: string;
  totalGbp: number;
  currency: string;
  shippingAddress: Record<string, unknown>;
  paidAt: string | null;
  createdAt: string;
  shipping: ShippingRecord | null;
  items: OrderItemRecord[];
}

type StatusFilter = "all" | "paid" | "pending" | "expired";

export default function OrdersPage() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();
  const { formatPrice } = useCurrency();

  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login?redirect=/orders");
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    if (authLoading || !user) return;
    let cancelled = false;

    fetch("/api/orders")
      .then(async (res) => {
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || "Unable to load orders.");
        }
        return res.json();
      })
      .then((data: { orders: OrderRecord[] }) => {
        if (!cancelled) {
          setOrders(data.orders ?? []);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Unable to load orders.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingOrders(false);
      });

    return () => {
      cancelled = true;
    };
  }, [authLoading, user]);

  const counts = useMemo(() => {
    const paid = orders.filter((o) => o.status === "paid").length;
    const pending = orders.filter((o) => o.status === "pending").length;
    const expired = orders.filter((o) => o.status === "expired").length;
    const totalKits = orders.reduce(
      (sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0),
      0
    );
    return { all: orders.length, paid, pending, expired, totalKits };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesStatus =
        statusFilter === "all" || order.status.toLowerCase() === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;

      const orderCode = `lk-${String(order.id).padStart(4, "0")}`;
      const itemText = order.items
        .map((i) => `${i.product.club} ${i.product.season} ${i.product.type}`)
        .join(" ")
        .toLowerCase();

      return orderCode.includes(q) || itemText.includes(q);
    });
  }, [orders, statusFilter, searchQuery]);

  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-[#F1EDE9] flex items-center justify-center p-6">
        <p className="text-sm text-[#414844]">Verifying session...</p>
      </div>
    );
  }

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
              <span>{user.fullName}</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#414844]" />
              <span className="font-semibold text-[#1C1C1A]">Orders History</span>
            </nav>

            <p className="text-[11px] font-semibold tracking-widest uppercase text-[#5E4200] mt-1">
              COLLECTOR LEDGER • VAULT ACCOUNT
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight uppercase text-[#1C1C1A] leading-none">
              ORDERS HISTORY
            </h1>
            <p className="text-[14px] text-[#414844] max-w-xl">
              Track insured archival dispatches, review payment confirmations, and inspect your past kit acquisitions.
            </p>
          </div>

          {/* Collector Quick Stats */}
          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl px-4 py-3">
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#414844]">
                Acquisitions
              </p>
              <p className="font-heading text-2xl font-bold text-[#1C1C1A] tabular-nums mt-0.5">
                {counts.totalKits} {counts.totalKits === 1 ? "Kit" : "Kits"}
              </p>
            </div>
            <div className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl px-4 py-3">
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#414844]">
                Paid Orders
              </p>
              <p className="font-heading text-2xl font-bold text-[#143728] tabular-nums mt-0.5">
                {counts.paid}
              </p>
            </div>
            <div className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl px-4 py-3">
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#414844]">
                Pending
              </p>
              <p className="font-heading text-2xl font-bold text-[#5E4200] tabular-nums mt-0.5">
                {counts.pending}
              </p>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <section className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter orders by status">
            {(
              [
                { key: "all", label: `All Orders (${counts.all})` },
                { key: "paid", label: `Paid (${counts.paid})` },
                { key: "pending", label: `Pending (${counts.pending})` },
                { key: "expired", label: `Expired (${counts.expired})` },
              ] as const
            ).map((tab) => {
              const active = statusFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setStatusFilter(tab.key)}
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
              placeholder="Search order # or kit name..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#F7F4EF] border border-[#DCDAD6] text-[13px] text-[#1C1C1A] placeholder-[#414844] focus:bg-[#FCF9F5] focus:border-[#143728] focus:outline-none"
            />
          </div>
        </section>

        {/* Orders List */}
        {loadingOrders ? (
          <div className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl p-10 text-center text-sm text-[#414844]">
            Loading your archival orders...
          </div>
        ) : error ? (
          <div className="bg-[#FCF9F5] border border-[#BA172B]/30 rounded-xl p-8 text-center text-sm text-[#BA172B]">
            {error}
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl p-10 text-center">
            <Package className="w-8 h-8 text-[#414844] mx-auto mb-2" />
            <p className="font-heading text-xl font-bold uppercase text-[#1C1C1A]">
              {orders.length === 0 ? "No Orders Yet" : "No Matching Archival Orders"}
            </p>
            <p className="text-[13.5px] text-[#414844] mt-1 mb-5">
              {orders.length === 0
                ? "Explore the archive to acquire your first authenticated vintage kit."
                : "Try clearing your search query or switching status filters."}
            </p>
            {orders.length === 0 && (
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-[#143728] hover:bg-[#002114] text-[#FCF9F5] text-xs font-semibold tracking-widest uppercase py-3 px-5 rounded-lg transition-colors"
              >
                <span>Browse Archive</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        ) : (
          <section className="flex flex-col gap-5">
            {filteredOrders.map((order) => {
              const orderNumber = `#LK-${String(order.id).padStart(4, "0")}`;
              const placedDate = new Date(order.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "2-digit",
                year: "numeric",
              });
              const addressText =
                typeof order.shippingAddress?.address === "string" &&
                order.shippingAddress.address.trim().length > 0
                  ? order.shippingAddress.address
                  : "Standard Archival Dispatch";

              const isPaid = order.status === "paid";
              const isExpired = order.status === "expired";

              return (
                <article
                  key={order.id}
                  className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl overflow-hidden shadow-sm"
                >
                  {isPaid && <div className="h-1 w-full bg-[#143728]" />}

                  {/* Order Meta Header */}
                  <div className="bg-[#F7F4EF] border-b border-[#DCDAD6] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                      <div>
                        <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#414844]">
                          Order Number
                        </p>
                        <p className="font-heading text-base font-bold tracking-wide text-[#1C1C1A] tabular-nums">
                          {orderNumber}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#414844]">
                          Placed On
                        </p>
                        <p className="text-[13px] font-medium text-[#1C1C1A]">{placedDate}</p>
                      </div>
                      <div>
                        <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#414844]">
                          Destination
                        </p>
                        <p className="text-[13px] font-medium text-[#1C1C1A] max-w-xs truncate">
                          {addressText}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {isPaid ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DDE4DE] border border-[#163829]/25 text-[#143728] text-[11px] font-semibold tracking-wider uppercase">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Paid
                        </span>
                      ) : isExpired ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F1EDE9] border border-[#DCDAD6] text-[#6E726E] text-[11px] font-semibold tracking-wider uppercase">
                          <XCircle className="w-3.5 h-3.5" />
                          Expired
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCF9F5] border border-[#B4995E]/70 text-[#5E4200] text-[11px] font-semibold tracking-wider uppercase">
                          <Clock className="w-3.5 h-3.5" />
                          Pending
                        </span>
                      )}

                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#143728] border border-[#B4995E]/70">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ECC070] shrink-0" aria-hidden="true" />
                        <span className="font-heading text-[16px] font-bold text-[#FCF9F5] tabular-nums leading-none">
                          {formatPrice(order.totalGbp)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="p-6 flex flex-col gap-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {order.items.map((item) => (
                        <Link
                          key={item.id}
                          href={`/products/${item.product.slug}`}
                          className="flex items-center gap-4 p-3 rounded-lg bg-[#F7F4EF]/80 border border-[#DCDAD6] hover:border-[#143728]/50 transition-colors"
                        >
                          {item.product.imageUrl ? (
                            <img
                              src={item.product.imageUrl}
                              alt={`${item.product.club} ${item.product.season}`}
                              className="w-16 h-16 rounded-lg object-cover border border-[#DCDAD6] shrink-0"
                            />
                          ) : (
                            <div className="w-16 h-16 rounded-lg bg-[#F1EDE9] border border-[#DCDAD6] flex items-center justify-center shrink-0">
                              <Package className="w-6 h-6 text-[#414844]" />
                            </div>
                          )}
                          <div className="min-w-0 flex-1">
                            <p className="text-[13.5px] font-semibold text-[#1C1C1A] truncate">
                              {item.product.club} ({item.product.season}) — {item.product.type}
                            </p>
                            <p className="text-[12px] text-[#414844] mt-0.5">
                              Qty {item.quantity} • {item.product.condition}
                            </p>
                            <p className="text-[12.5px] font-semibold text-[#1C1C1A] tabular-nums mt-1">
                              {formatPrice(item.unitPriceGbp)}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>

                    {isPaid && (
                      <div className="border-t border-[#DCDAD6] pt-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        {order.shipping ? (
                          <>
                            <div className="flex flex-wrap items-center gap-3 text-[12px]">
                              <span className="inline-flex items-center gap-1 font-semibold text-[#143728]">
                                <CheckCircle2 className="w-4 h-4" />
                                Authenticated
                              </span>
                              <span className="w-5 h-px bg-[#143728]" />
                              <span
                                className={`inline-flex items-center gap-1 font-semibold ${
                                  ["dispatched", "in_transit", "delivered"].includes(
                                    order.shipping.status
                                  )
                                    ? "text-[#143728]"
                                    : "text-[#414844]"
                                }`}
                              >
                                <Truck className="w-4 h-4" />
                                {order.shipping.status === "delivered"
                                  ? "Delivered"
                                  : order.shipping.status === "in_transit"
                                  ? "In Transit"
                                  : order.shipping.status === "dispatched"
                                  ? "Dispatched"
                                  : "Processing"}
                              </span>
                              {order.shipping.carrier && (
                                <span className="text-[#414844]">
                                  • {order.shipping.carrier}
                                  {order.shipping.trackingNumber
                                    ? ` (${order.shipping.trackingNumber})`
                                    : ""}
                                </span>
                              )}
                            </div>

                            {order.shipping.trackingUrl && (
                              <a
                                href={order.shipping.trackingUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-2 rounded-lg bg-[#143728] hover:bg-[#002114] text-[#FCF9F5] text-[11.5px] font-semibold tracking-wider uppercase transition-colors inline-flex items-center gap-1.5 self-start md:self-auto"
                              >
                                <Truck className="w-3.5 h-3.5 text-[#ECC070]" />
                                <span>Track Dispatch</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </>
                        ) : (
                          <div className="flex items-center gap-2 text-[12px] text-[#143728]">
                            <ShieldCheck className="w-4 h-4 shrink-0" />
                            <span>
                              Authenticated • Preparing insured archival dispatch
                            </span>
                          </div>
                        )}
                      </div>
                    )}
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
