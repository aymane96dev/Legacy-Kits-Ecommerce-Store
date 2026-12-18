import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import type { KitCondition, KitEra, KitItem } from "@/types";

export interface ProductQueryParams {
  search?: string;
  era?: KitEra | "";
  type?: KitItem["type"] | "";
  condition?: KitCondition | "";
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
  const era = params.era ?? "";
  const type = params.type ?? "";
  const condition = params.condition ?? "";
  const limit = Math.max(1, Math.min(24, params.limit ?? 6));
  const requestedPage = Math.max(1, params.page ?? 1);

  const where: Prisma.ProductWhereInput = {};

  if (era) where.era = era;
  if (type) where.type = type;
  if (condition) where.condition = condition;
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
