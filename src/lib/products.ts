import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import type { KitCondition, KitEra, KitItem } from "@/types";

export type ProductCategory = "clubs" | "nations";

export interface ProductQueryParams {
  search?: string;
  era?: string;
  type?: KitItem["type"] | "";
  condition?: KitCondition | "";
  category?: ProductCategory | "";
  provenance?: boolean;
  page?: number;
  limit?: number;
}

export interface ProductQueryResult {
  items: KitItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export async function queryProducts(
  params: ProductQueryParams
): Promise<ProductQueryResult> {
  const search = (params.search ?? "").trim();
  const era = (params.era ?? "").trim();
  const type = params.type ?? "";
  const condition = params.condition ?? "";
  const category = params.category ?? "";
  const provenance = Boolean(params.provenance);
  const limit = Math.max(1, Math.min(24, params.limit ?? 6));
  const requestedPage = Math.max(1, params.page ?? 1);

  const where: Prisma.ProductWhereInput = {};

  if (era === "1970s-1980s") {
    where.era = { in: ["1970s", "1980s"] };
  } else if (era === "1980s-1990s") {
    where.era = { in: ["1980s", "1990s"] };
  } else if (era === "1990s-2000s") {
    where.era = { in: ["1990s", "2000s"] };
  } else if (era === "after-2000s") {
    where.era = { notIn: ["1970s", "1980s", "1990s"] };
  } else if (era) {
    where.era = era;
  }

  if (type) where.type = type;
  if (condition) where.condition = condition;
  if (category === "clubs") {
    where.nation = null;
  } else if (category === "nations") {
    where.nation = { not: null };
  }
  if (provenance) {
    where.provenance = { not: "" };
  }
  if (search) {
    where.OR = [
      { club: { contains: search, mode: "insensitive" } },
      { nation: { contains: search, mode: "insensitive" } },
      { season: { contains: search, mode: "insensitive" } },
      { provenance: { contains: search, mode: "insensitive" } },
      { features: { has: search } },
    ];
  }

  const total = await prisma.product.count({ where });
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const page = Math.min(requestedPage, totalPages);
  const skip = (page - 1) * limit;

  const rows = await prisma.product.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: limit,
    skip,
  });

  const items: KitItem[] = rows.map((row) => ({
    id: row.id,
    club: row.club,
    nation: row.nation ?? undefined,
    season: row.season,
    type: row.type as KitItem["type"],
    era: row.era as KitEra,
    badgeText: row.badgeText ?? undefined,
    price: Number(row.priceGbp),
    currency: row.currency,
    condition: row.condition as KitCondition,
    provenance: row.provenance,
    features: row.features,
  }));

  return { items, total, page, limit, totalPages };
}
