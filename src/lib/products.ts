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

export interface ProductFacets {
  eras: string[];
  types: string[];
  conditions: string[];
  storiesCount: number;
}

export interface ProductQueryResult {
  items: KitItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  facets: ProductFacets;
}

const TYPE_ORDER = ["Home", "Away", "Third", "Special Edition"];
const CONDITION_ORDER = [
  "Deadstock / NWT",
  "Match Worn",
  "Match Issue",
  "Mint Vintage",
  "Excellent",
];

function sortByOrder(values: string[], order: string[]): string[] {
  return [...values].sort((a, b) => {
    const idxA = order.indexOf(a);
    const idxB = order.indexOf(b);
    if (idxA === -1 && idxB === -1) return a.localeCompare(b);
    if (idxA === -1) return 1;
    if (idxB === -1) return -1;
    return idxA - idxB;
  });
}

async function getProductFacets(): Promise<ProductFacets> {
  const [eraRows, typeRows, conditionRows, storiesCount] = await Promise.all([
    prisma.product.findMany({
      distinct: ["era"],
      select: { era: true },
      orderBy: { era: "asc" },
    }),
    prisma.product.findMany({
      distinct: ["type"],
      select: { type: true },
    }),
    prisma.product.findMany({
      distinct: ["condition"],
      select: { condition: true },
    }),
    prisma.product.count({
      where: {
        AND: [{ story: { not: null } }, { story: { not: "" } }],
      },
    }),
  ]);

  return {
    eras: eraRows.map((r) => r.era),
    types: sortByOrder(
      typeRows.map((r) => r.type),
      TYPE_ORDER
    ),
    conditions: sortByOrder(
      conditionRows.map((r) => r.condition),
      CONDITION_ORDER
    ),
    storiesCount,
  };
}

export async function queryProducts(
  params: ProductQueryParams
): Promise<ProductQueryResult> {
  const search = (params.search ?? "").trim();
  const era = (params.era ?? "").trim();
  const type = (params.type ?? "").trim();
  const condition = (params.condition ?? "").trim();
  const category = params.category ?? "";
  const provenance = Boolean(params.provenance);
  const limit = Math.max(1, Math.min(24, params.limit ?? 6));
  const requestedPage = Math.max(1, params.page ?? 1);

  const conditions: Prisma.ProductWhereInput[] = [];

  if (era === "1970s-1980s") {
    conditions.push({ era: { in: ["1970s", "1980s"] } });
  } else if (era === "1980s-1990s") {
    conditions.push({ era: { in: ["1980s", "1990s"] } });
  } else if (era === "1990s-2000s") {
    conditions.push({ era: { in: ["1990s", "2000s"] } });
  } else if (era === "after-2000s") {
    conditions.push({ era: { notIn: ["1970s", "1980s", "1990s", "2000s"] } });
  } else if (era) {
    conditions.push({ era: { equals: era, mode: "insensitive" } });
  }

  if (type) {
    conditions.push({ type: { equals: type, mode: "insensitive" } });
  }

  if (condition) {
    conditions.push({ condition: { equals: condition, mode: "insensitive" } });
  }

  if (category === "clubs") {
    const clubRows = await prisma.$queryRaw<{ id: string }[]>`
      SELECT id FROM products
      WHERE nation IS NULL OR LOWER(club) <> LOWER(nation)
    `;
    conditions.push({ id: { in: clubRows.map((r) => r.id) } });
  } else if (category === "nations") {
    const nationRows = await prisma.$queryRaw<{ id: string }[]>`
      SELECT id FROM products
      WHERE nation IS NOT NULL AND LOWER(club) = LOWER(nation)
    `;
    conditions.push({ id: { in: nationRows.map((r) => r.id) } });
  }

  if (provenance) {
    conditions.push({
      AND: [{ story: { not: null } }, { story: { not: "" } }],
    });
  }

  if (search) {
    conditions.push({
      OR: [
        { club: { contains: search, mode: "insensitive" } },
        { nation: { contains: search, mode: "insensitive" } },
        { season: { contains: search, mode: "insensitive" } },
        { badgeText: { contains: search, mode: "insensitive" } },
        { provenance: { contains: search, mode: "insensitive" } },
        { story: { contains: search, mode: "insensitive" } },
        { features: { has: search } },
      ],
    });
  }

  const where: Prisma.ProductWhereInput =
    conditions.length > 0 ? { AND: conditions } : {};

  const [total, facets] = await Promise.all([
    prisma.product.count({ where }),
    getProductFacets(),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / limit));
  const page = Math.min(requestedPage, totalPages);
  const skip = (page - 1) * limit;

  const rows = await prisma.product.findMany({
    where,
    include: {
      images: {
        orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
        take: 1,
      },
      variants: {
        include: {
          inventory: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
    take: limit,
    skip,
  });

  const items: (KitItem & { inStock: boolean })[] = rows.map((row) => ({
    id: String(row.id),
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
    story: row.story ?? undefined,
    features: row.features,
    imageUrl: row.images[0]?.imageUrl ?? row.imageUrl ?? undefined,
    inStock:
      row.variants.length > 0
        ? row.variants.some(
            (v) => v.isActive && Boolean(v.inventory && v.inventory.quantityAvailable > 0)
          )
        : row.stock > 0,
  }));

  return { items, total, page, limit, totalPages, facets };
}
