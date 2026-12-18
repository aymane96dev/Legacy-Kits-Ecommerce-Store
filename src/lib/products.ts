import { pool } from "@/lib/db";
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

interface ProductRow {
  id: string;
  club: string;
  nation: string | null;
  season: string;
  type: KitItem["type"];
  era: KitEra;
  badge_text: string | null;
  price_gbp: string | number;
  currency: string;
  condition: KitCondition;
  provenance: string;
  features: string[] | null;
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

  const conditions: string[] = [];
  const values: unknown[] = [];

  if (era) {
    values.push(era);
    conditions.push(`era = $${values.length}`);
  }
  if (type) {
    values.push(type);
    conditions.push(`type = $${values.length}`);
  }
  if (condition) {
    values.push(condition);
    conditions.push(`condition = $${values.length}`);
  }
  if (search) {
    values.push(`%${search}%`);
    const idx = values.length;
    conditions.push(
      `(club ILIKE $${idx} OR COALESCE(nation, '') ILIKE $${idx} OR season ILIKE $${idx} OR provenance ILIKE $${idx} OR array_to_string(features, ' ') ILIKE $${idx})`
    );
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const countResult = await pool.query<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM products ${whereClause}`,
    values
  );

  const total = Number.parseInt(countResult.rows[0]?.count ?? "0", 10);
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const page = Math.min(requestedPage, totalPages);
  const offset = (page - 1) * limit;

  const dataValues = [...values, limit, offset];
  const limitIdx = values.length + 1;
  const offsetIdx = values.length + 2;

  const rowsResult = await pool.query<ProductRow>(
    `SELECT id, club, nation, season, type, era, badge_text, price_gbp, currency, condition, provenance, features
     FROM products
     ${whereClause}
     ORDER BY created_at DESC
     LIMIT $${limitIdx} OFFSET $${offsetIdx}`,
    dataValues
  );

  const items: KitItem[] = rowsResult.rows.map((row) => ({
    id: row.id,
    club: row.club,
    nation: row.nation ?? undefined,
    season: row.season,
    type: row.type,
    era: row.era,
    badgeText: row.badge_text ?? undefined,
    price: Number(row.price_gbp),
    currency: row.currency,
    condition: row.condition,
    provenance: row.provenance,
    features: row.features ?? [],
  }));

  return { items, total, page, limit, totalPages };
}
