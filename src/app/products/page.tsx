"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  X,
  BookOpen,
} from "lucide-react";
import type { KitCondition, KitItem } from "@/types";
import type { ProductCategory, ProductFacets } from "@/lib/products";
import { AddToBagButton } from "@/components/common/add-to-bag-button";
import { FavoriteButton } from "@/components/common/favorite-button";
import { PriceDisplay } from "@/components/common/price-display";

interface ProductsResponse {
  items: KitItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  facets: ProductFacets;
}

const DEFAULT_FACETS: ProductFacets = {
  eras: ["1970s", "1980s", "1990s", "2000s"],
  types: ["Home", "Away", "Third"],
  conditions: [
    "Deadstock / NWT",
    "Match Worn",
    "Match Issue",
    "Mint Vintage",
    "Excellent",
  ],
  storiesCount: 0,
};

const ERA_RANGE_LABELS: Record<string, string> = {
  "1970s-1980s": "1970s – 1980s",
  "1980s-1990s": "Golden Era (1980s – 1990s)",
  "1990s-2000s": "1990s – 2000s",
  "after-2000s": "After 2000s",
};

const CATEGORY_OPTIONS: { value: ProductCategory; label: string }[] = [
  { value: "clubs", label: "Club Originals" },
  { value: "nations", label: "National Squads" },
];

function buildQueryString(filters: {
  search: string;
  category: ProductCategory | "";
  era: string;
  type: KitItem["type"] | "";
  condition: KitCondition | "";
  provenance: boolean;
  page?: number;
}): string {
  const params = new URLSearchParams();
  if (filters.search.trim()) params.set("search", filters.search.trim());
  if (filters.category) params.set("category", filters.category);
  if (filters.era) params.set("era", filters.era);
  if (filters.type) params.set("type", filters.type);
  if (filters.condition) params.set("condition", filters.condition);
  if (filters.provenance) params.set("provenance", "true");
  if (filters.page && filters.page > 1) params.set("page", String(filters.page));
  return params.toString();
}

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const limit = 6;

  // Derive active filters directly from URL query params (single source of truth)
  const urlSearch = searchParams.get("search") ?? "";
  const category = (searchParams.get("category") as ProductCategory | "") || "";
  const era = searchParams.get("era") ?? "";
  const type = (searchParams.get("type") as KitItem["type"] | "") || "";
  const condition = (searchParams.get("condition") as KitCondition | "") || "";
  const provenance = searchParams.get("provenance") === "true";
  const page = Math.max(
    1,
    Number.parseInt(searchParams.get("page") ?? "1", 10) || 1
  );

  // Local input state for snappy typing; syncs when URL search changes externally
  const [searchInput, setSearchInput] = useState(urlSearch);
  const [prevUrlSearch, setPrevUrlSearch] = useState(urlSearch);
  if (urlSearch !== prevUrlSearch) {
    setPrevUrlSearch(urlSearch);
    setSearchInput(urlSearch);
  }

  const [data, setData] = useState<ProductsResponse>({
    items: [],
    total: 0,
    page: 1,
    limit,
    totalPages: 1,
    facets: DEFAULT_FACETS,
  });
  const requestKey = `${page}|${urlSearch.trim()}|${category}|${era}|${type}|${condition}|${provenance}`;
  const [loadedKey, setLoadedKey] = useState("");
  const [error, setError] = useState<string | null>(null);
  const loading = loadedKey !== requestKey;

  const updateUrl = useCallback(
    (next: {
      search?: string;
      category?: ProductCategory | "";
      era?: string;
      type?: KitItem["type"] | "";
      condition?: KitCondition | "";
      provenance?: boolean;
      page?: number;
    }) => {
      const qs = buildQueryString({
        search: next.search ?? searchInput,
        category: next.category ?? category,
        era: next.era ?? era,
        type: next.type ?? type,
        condition: next.condition ?? condition,
        provenance: next.provenance ?? provenance,
        page: next.page ?? 1,
      });
      router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
    },
    [router, searchInput, category, era, type, condition, provenance]
  );

  // Debounce search input updates into the URL
  useEffect(() => {
    const trimmed = searchInput.trim();
    if (trimmed === urlSearch.trim()) return;
    const timer = setTimeout(() => {
      updateUrl({ search: trimmed, page: 1 });
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput, urlSearch, updateUrl]);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });
    if (urlSearch.trim()) params.set("search", urlSearch.trim());
    if (category) params.set("category", category);
    if (era) params.set("era", era);
    if (type) params.set("type", type);
    if (condition) params.set("condition", condition);
    if (provenance) params.set("provenance", "true");

    fetch(`/api/products?${params.toString()}`, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch products (${res.status})`);
        }
        return (await res.json()) as ProductsResponse;
      })
      .then((json) => {
        setData(json);
        setError(null);
        setLoadedKey(requestKey);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError(
          err instanceof Error ? err.message : "Unable to load products"
        );
        setLoadedKey(requestKey);
      });

    return () => controller.abort();
  }, [requestKey, urlSearch, category, era, type, condition, provenance, page]);

  const handleReset = () => {
    setSearchInput("");
    setPrevUrlSearch("");
    router.replace("/products", { scroll: false });
  };

  const facets = data.facets ?? DEFAULT_FACETS;
  const activeRangeLabel = era ? ERA_RANGE_LABELS[era] : undefined;
  const hasActiveFilters = Boolean(
    urlSearch.trim() || category || era || type || condition || provenance
  );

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
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search club, nation, season, sponsor..."
              className="w-full rounded-lg border border-neutral-300 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:focus:border-neutral-300"
            />
          </div>

          <select
            value={category}
            onChange={(e) =>
              updateUrl({
                category: e.target.value as ProductCategory | "",
                page: 1,
              })
            }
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
            onChange={(e) => updateUrl({ era: e.target.value, page: 1 })}
            aria-label="Filter by era"
            className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950"
          >
            <option value="">All Eras</option>
            {activeRangeLabel && <option value={era}>{activeRangeLabel}</option>}
            {facets.eras.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={type}
            onChange={(e) =>
              updateUrl({
                type: e.target.value as KitItem["type"] | "",
                page: 1,
              })
            }
            aria-label="Filter by kit type"
            className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950"
          >
            <option value="">All Types</option>
            {type && !facets.types.includes(type) && (
              <option value={type}>{type}</option>
            )}
            {facets.types.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <div className="flex gap-2">
            <select
              value={condition}
              onChange={(e) =>
                updateUrl({
                  condition: e.target.value as KitCondition | "",
                  page: 1,
                })
              }
              aria-label="Filter by condition"
              className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950"
            >
              <option value="">All Conditions</option>
              {facets.conditions.map((item) => (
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

        {/* Provenance & Stories toggle + active filter chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => updateUrl({ provenance: !provenance, page: 1 })}
            aria-pressed={provenance}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${provenance
                ? "border-amber-500 bg-amber-100 text-amber-950 dark:border-amber-600 dark:bg-amber-950/60 dark:text-amber-100"
                : "border-neutral-300 bg-white text-neutral-700 hover:border-amber-400 hover:bg-amber-50/60 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300"
              }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Provenance & Stories</span>
            {facets.storiesCount > 0 && (
              <span className="rounded-full bg-black/10 px-1.5 py-0.2 text-[10px] dark:bg-white/15">
                {facets.storiesCount}
              </span>
            )}
            {provenance && <X className="h-3 w-3" />}
          </button>

          {activeRangeLabel && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-3 py-1 text-xs font-medium text-neutral-800 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200">
              {activeRangeLabel}
              <button
                type="button"
                onClick={() => updateUrl({ era: "", page: 1 })}
                aria-label="Remove era range filter"
                className="hover:text-neutral-500"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="ml-auto text-xs font-medium text-neutral-500 underline-offset-2 hover:text-neutral-900 hover:underline dark:hover:text-neutral-200"
            >
              Clear all
            </button>
          )}
        </div>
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
      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: limit }).map((_, idx) => (
            <div
              key={idx}
              className="h-64 animate-pulse rounded-xl border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900"
            />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
          {error}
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
              className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-neutral-800 dark:bg-neutral-950"
            >
              <div>
                <div className="relative mb-4 aspect-3/4 w-full overflow-hidden rounded-lg border border-neutral-200 bg-[#EAE0CD] dark:border-neutral-800">
                  {kit.imageUrl ? (
                    <img
                      src={kit.imageUrl}
                      alt={`${kit.club} ${kit.season} ${kit.type} kit`}
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                      <span className="font-heading text-4xl text-charcoal/25">
                        {kit.season.split("-")[0]}
                      </span>
                      <span className="mt-1 font-heading text-lg tracking-widest text-charcoal">
                        {kit.club}
                      </span>
                      <span className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                        {kit.type}
                      </span>
                    </div>
                  )}
                </div>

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
                    {kit.story && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                        <BookOpen className="h-3 w-3" />
                        Story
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

                {kit.story && (
                  <div
                    className={`mt-3 rounded-lg border px-3 py-2 text-xs leading-relaxed ${provenance
                        ? "border-amber-300 bg-amber-50/80 text-amber-950 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-100"
                        : "border-neutral-200 bg-neutral-50 text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-300"
                      }`}
                  >
                    <span className="mb-1 flex items-center gap-1 font-semibold uppercase tracking-wider text-[10px] text-amber-800 dark:text-amber-300">
                      <BookOpen className="h-3 w-3" />
                      Archival Story
                    </span>
                    <p>{kit.story}</p>
                  </div>
                )}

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

              <div className="mt-6 flex flex-col gap-3 border-t border-neutral-100 pt-4 dark:border-neutral-800">
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-[#143728] border border-[#B4995E]/70 shadow-sm whitespace-nowrap shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ECC070] shrink-0" aria-hidden="true" />
                    <PriceDisplay
                      amountInGbp={kit.price}
                      className="font-heading text-[20px] font-bold tracking-wide text-[#FCF9F5] tabular-nums leading-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href={`/products/${kit.id}`}
                    className="px-4 py-2.5 rounded-lg border border-[#DCDAD6] bg-[#FCF9F5] hover:bg-[#F7F4EF] hover:border-[#163829] text-[#163829] text-[11.5px] font-semibold tracking-wider uppercase inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
                  >
                    <span>More Details</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <AddToBagButton kit={kit} className="w-full justify-center whitespace-nowrap" />
                </div>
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
          onClick={() => updateUrl({ page: Math.max(1, data.page - 1) })}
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
            onClick={() => updateUrl({ page: pageNum })}
            disabled={loading}
            aria-current={pageNum === data.page ? "page" : undefined}
            className={`rounded-lg px-3.5 py-2 text-sm font-medium ${pageNum === data.page
                ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                : "border border-neutral-300 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
              }`}
          >
            {pageNum}
          </button>
        ))}

        <button
          type="button"
          onClick={() =>
            updateUrl({ page: Math.min(data.totalPages, data.page + 1) })
          }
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
