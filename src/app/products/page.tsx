"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, ChevronLeft, ChevronRight, RotateCcw, X } from "lucide-react";
import type { KitCondition, KitItem } from "@/types";
import type { ProductCategory } from "@/lib/products";
import { AddToBagButton } from "@/components/common/add-to-bag-button";
import { FavoriteButton } from "@/components/common/favorite-button";
import { PriceDisplay } from "@/components/common/price-display";

interface ProductsResponse {
  items: KitItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const ERA_OPTIONS = [
  { value: "1970s-1980s", label: "70s - 80s" },
  { value: "1980s-1990s", label: "80s - 90s" },
  { value: "1990s-2000s", label: "1990s - 2000s" },
  { value: "after-2000s", label: "After 2000s" },
];

const CATEGORY_OPTIONS: { value: ProductCategory; label: string }[] = [
  { value: "clubs", label: "Club Originals" },
  { value: "nations", label: "National Squads" },
];

const TYPES: KitItem["type"][] = ["Home", "Away", "Third", "Special Edition"];
const CONDITIONS: KitCondition[] = [
  "Deadstock / NWT",
  "Mint Vintage",
  "Match Issue",
  "Match Worn",
  "Excellent",
];

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [category, setCategory] = useState<ProductCategory | "">(
    (searchParams.get("category") as ProductCategory | "") || ""
  );
  const [era, setEra] = useState(searchParams.get("era") ?? "");
  const [type, setType] = useState<KitItem["type"] | "">(
    (searchParams.get("type") as KitItem["type"] | "") || ""
  );
  const [condition, setCondition] = useState<KitCondition | "">(
    (searchParams.get("condition") as KitCondition | "") || ""
  );
  const [provenance, setProvenance] = useState(
    searchParams.get("provenance") === "true"
  );
  const [page, setPage] = useState(1);
  const limit = 6;

  // Sync filters when navigating via navbar links with query params
  useEffect(() => {
    setSearch(searchParams.get("search") ?? "");
    setCategory((searchParams.get("category") as ProductCategory | "") || "");
    setEra(searchParams.get("era") ?? "");
    setType((searchParams.get("type") as KitItem["type"] | "") || "");
    setCondition((searchParams.get("condition") as KitCondition | "") || "");
    setProvenance(searchParams.get("provenance") === "true");
    setPage(1);
  }, [searchParams]);

  const [data, setData] = useState<ProductsResponse>({
    items: [],
    total: 0,
    page: 1,
    limit,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });
      if (search.trim()) params.set("search", search.trim());
      if (category) params.set("category", category);
      if (era) params.set("era", era);
      if (type) params.set("type", type);
      if (condition) params.set("condition", condition);
      if (provenance) params.set("provenance", "true");

      const res = await fetch(`/api/products?${params.toString()}`, {
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error(`Failed to fetch products (${res.status})`);
      }
      const json: ProductsResponse = await res.json();
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load products");
    } finally {
      setLoading(false);
    }
  }, [search, category, era, type, condition, provenance, page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchProducts]);

  const handleReset = () => {
    setSearch("");
    setCategory("");
    setEra("");
    setType("");
    setCondition("");
    setProvenance(false);
    setPage(1);
    router.replace("/products", { scroll: false });
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-2 border-b border-neutral-200 pb-6 dark:border-neutral-800">
        <h1 className="text-3xl font-bold tracking-tight">Vintage Kits Archive</h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Authenticated match-worn, deadstock, and mint vintage football shirts.
        </p>
      </div>

      {/* Search & Filters */}
      <section className="mb-8 space-y-3 rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          <div className="relative md:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search club, nation, season, sponsor..."
              className="w-full rounded-lg border border-neutral-300 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:focus:border-neutral-300"
            />
          </div>

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value as ProductCategory | "");
              setPage(1);
            }}
            aria-label="Filter by category"
            className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950"
          >
            <option value="">All Teams</option>
            {CATEGORY_OPTIONS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <select
            value={era}
            onChange={(e) => {
              setEra(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by era"
            className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950"
          >
            <option value="">All Eras</option>
            {ERA_OPTIONS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <select
            value={type}
            onChange={(e) => {
              setType(e.target.value as KitItem["type"] | "");
              setPage(1);
            }}
            aria-label="Filter by kit type"
            className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950"
          >
            <option value="">All Types</option>
            {TYPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <div className="flex gap-2">
            <select
              value={condition}
              onChange={(e) => {
                setCondition(e.target.value as KitCondition | "");
                setPage(1);
              }}
              aria-label="Filter by condition"
              className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950"
            >
              <option value="">All Conditions</option>
              {CONDITIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleReset}
              title="Reset filters"
              className="inline-flex items-center justify-center rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-950 dark:hover:bg-neutral-800"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {provenance && (
          <div className="flex items-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
              Provenance & Stories
              <button
                type="button"
                onClick={() => {
                  setProvenance(false);
                  setPage(1);
                }}
                aria-label="Remove provenance filter"
                className="hover:text-amber-700"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          </div>
        )}
      </section>

      {/* Results count */}
      <div className="mb-4 flex items-center justify-between text-sm text-neutral-600 dark:text-neutral-400">
        <span>
          Showing {data.items.length} of {data.total} kits
        </span>
        <span>
          Page {data.page} of {data.totalPages}
        </span>
      </div>

      {/* Product Grid */}
      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
          {error}
        </div>
      ) : loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: limit }).map((_, idx) => (
            <div
              key={idx}
              className="h-64 animate-pulse rounded-xl border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900"
            />
          ))}
        </div>
      ) : data.items.length === 0 ? (
        <div className="rounded-xl border border-neutral-200 p-12 text-center dark:border-neutral-800">
          <p className="text-base font-medium">No kits match your filters.</p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-3 rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((kit) => (
            <article
              key={kit.id}
              className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-neutral-800 dark:bg-neutral-950"
            >
              <div>
                <div className="mb-3 flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200">
                      {kit.era} • {kit.type}
                    </span>
                    {kit.badgeText && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">
                        {kit.badgeText}
                      </span>
                    )}
                  </div>
                  <FavoriteButton kit={kit} className="h-8 w-8 shrink-0" />
                </div>

                <h2 className="text-lg font-semibold">
                  {kit.club} ({kit.season})
                </h2>
                <p className="mt-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  Condition: {kit.condition}
                </p>
                <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300">
                  {kit.provenance}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {kit.features.map((feat) => (
                    <span
                      key={feat}
                      className="rounded-md border border-neutral-200 px-2 py-0.5 text-xs text-neutral-600 dark:border-neutral-800 dark:text-neutral-400"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4 dark:border-neutral-800">
                <div className="text-lg font-bold">
                  <PriceDisplay amountInGbp={kit.price} />
                </div>
                <AddToBagButton kit={kit} />
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Pagination */}
      <nav
        aria-label="Pagination"
        className="mt-10 flex items-center justify-center gap-2"
      >
        <button
          type="button"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={data.page <= 1 || loading}
          className="inline-flex items-center gap-1 rounded-lg border border-neutral-300 px-3 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40 dark:border-neutral-700"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </button>

        {Array.from({ length: data.totalPages }, (_, i) => i + 1).map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            onClick={() => setPage(pageNum)}
            disabled={loading}
            aria-current={pageNum === data.page ? "page" : undefined}
            className={`rounded-lg px-3.5 py-2 text-sm font-medium ${
              pageNum === data.page
                ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                : "border border-neutral-300 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
            }`}
          >
            {pageNum}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
          disabled={data.page >= data.totalPages || loading}
          className="inline-flex items-center gap-1 rounded-lg border border-neutral-300 px-3 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40 dark:border-neutral-700"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </button>
      </nav>
    </main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="h-64 animate-pulse rounded-xl border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900" />
        </main>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
