import { NextRequest, NextResponse } from "next/server";
import { queryProducts } from "@/lib/products";
import type { KitCondition, KitEra, KitItem } from "@/types";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const search = searchParams.get("search") ?? "";
    const era = (searchParams.get("era") ?? "") as KitEra | "";
    const type = (searchParams.get("type") ?? "") as KitItem["type"] | "";
    const condition = (searchParams.get("condition") ?? "") as KitCondition | "";
    const page = Number.parseInt(searchParams.get("page") ?? "1", 10) || 1;
    const limit = Number.parseInt(searchParams.get("limit") ?? "6", 10) || 6;

    const result = await queryProducts({
      search,
      era,
      type,
      condition,
      page,
      limit,
    });

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products from database" },
      { status: 500 }
    );
  }
}
