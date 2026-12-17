"use client";

import React from "react";
import { useCurrency } from "@/context/currency-context";
import { cn } from "@/lib/utils";

interface PriceDisplayProps {
  amountInGbp: number;
  className?: string;
}

export function PriceDisplay({ amountInGbp, className }: PriceDisplayProps) {
  const { formatPrice } = useCurrency();
  return <span className={cn("font-heading", className)}>{formatPrice(amountInGbp)}</span>;
}
