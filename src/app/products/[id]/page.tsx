import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { KitCondition, KitEra, KitItem } from "@/types";
import { ProductDetailClient } from "@/components/products/product-detail-client";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

async function ProductDetailContent({ params }: ProductDetailPageProps) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    notFound();
  }

  const row = await prisma.product.findUnique({
    where: { id: numericId },
    include: {
      images: {
        orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
        take: 1,
      },
      variants: {
        include: {
          inventory: true,
        },
        orderBy: { price: "asc" },
      },
    },
  });

  if (!row) {
    notFound();
  }

  const kit: KitItem & { stock: number } = {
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
    stock: row.stock,
  };

  const relatedRows = await prisma.product.findMany({
    where: { id: { not: numericId } },
    include: {
      images: {
        orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
        take: 1,
      },
    },
    take: 2,
    orderBy: { id: "asc" },
  });

  const relatedKits: KitItem[] = relatedRows.map((r) => ({
    id: String(r.id),
    club: r.club,
    nation: r.nation ?? undefined,
    season: r.season,
    type: r.type as KitItem["type"],
    era: r.era as KitEra,
    badgeText: r.badgeText ?? undefined,
    price: Number(r.priceGbp),
    currency: r.currency,
    condition: r.condition as KitCondition,
    provenance: r.provenance,
    story: r.story ?? undefined,
    features: r.features,
    imageUrl: r.images[0]?.imageUrl ?? r.imageUrl ?? undefined,
  }));

  const variants = row.variants.map((v) => ({
    id: v.id,
    sku: v.sku,
    size: v.size,
    color: v.color,
    price: Number(v.price),
    compareAtPrice: v.compareAtPrice ? Number(v.compareAtPrice) : null,
    isActive: v.isActive,
    inventory: v.inventory
      ? {
          quantityAvailable: v.inventory.quantityAvailable,
          quantityReserved: v.inventory.quantityReserved,
          reorderLevel: v.inventory.reorderLevel,
        }
      : null,
  }));

  return <ProductDetailClient kit={kit} variants={variants} relatedKits={relatedKits} />;
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
