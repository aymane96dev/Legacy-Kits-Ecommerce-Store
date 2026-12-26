export interface NavItem {
  label: string;
  href: string;
  badge?: string;
  description?: string;
}

export type KitEra = "1970s" | "1980s" | "1990s" | "2000s";

export type KitCondition =
  | "Deadstock / NWT"
  | "Mint Vintage"
  | "Match Issue"
  | "Match Worn"
  | "Excellent";

export interface KitItem {
  id: string;
  club: string;
  nation?: string;
  season: string;
  type: "Home" | "Away" | "Third" | "Special Edition";
  era: KitEra;
  badgeText?: string;
  price: number;
  currency: string;
  condition: KitCondition;
  provenance: string;
  story?: string;
  features: string[];
  imageUrl?: string;
}

export interface CartItem {
  id: string;
  club: string;
  season: string;
  type: string;
  price: number; // Base price in GBP
  condition: string;
  quantity: number;
  imageUrl?: string;
}
