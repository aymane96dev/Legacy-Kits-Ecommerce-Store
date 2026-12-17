import type { KitCondition, KitEra, KitItem } from "@/types";

export const PRODUCTS_CATALOG: KitItem[] = [
  {
    id: "ac-milan-1988-89-home",
    club: "AC Milan",
    nation: "Italy",
    season: "1988/89",
    type: "Home",
    era: "1980s",
    badgeText: "European Cup",
    price: 295,
    currency: "GBP",
    condition: "Mint Vintage",
    provenance: "Sourced from a private Milanese collection; verified Kappa stitched crest.",
    features: ["Kappa", "Long Sleeve", "Mediolanum Sponsor"],
  },
  {
    id: "brazil-1970-world-cup-home",
    club: "Brazil",
    nation: "Brazil",
    season: "1970",
    type: "Home",
    era: "1970s",
    badgeText: "World Cup",
    price: 450,
    currency: "GBP",
    condition: "Deadstock / NWT",
    provenance: "Original 1970s Athleta cotton-blend issue with unworn tags.",
    features: ["Athleta", "Cotton Blend", "Mexico 70"],
  },
  {
    id: "manchester-united-1992-94-home",
    club: "Manchester United",
    nation: "England",
    season: "1992/94",
    type: "Home",
    era: "1990s",
    badgeText: "Premier League",
    price: 210,
    currency: "GBP",
    condition: "Excellent",
    provenance: "Authenticated Umbro lace-up collar with Sharp sponsor.",
    features: ["Umbro", "Lace-Up Collar", "Sharp"],
  },
  {
    id: "arsenal-1991-93-away",
    club: "Arsenal",
    nation: "England",
    season: "1991/93",
    type: "Away",
    era: "1990s",
    badgeText: "Bruised Banana",
    price: 320,
    currency: "GBP",
    condition: "Mint Vintage",
    provenance: "Iconic Adidas bruised banana geometric print, verified period label.",
    features: ["Adidas", "JVC Sponsor", "Geometric"],
  },
  {
    id: "france-1998-world-cup-home",
    club: "France",
    nation: "France",
    season: "1998",
    type: "Home",
    era: "1990s",
    badgeText: "World Cup",
    price: 260,
    currency: "GBP",
    condition: "Match Issue",
    provenance: "Player-issue Adidas Equipment template from France 98.",
    features: ["Adidas", "Zidane Era", "Match Issue"],
  },
  {
    id: "real-madrid-2001-02-home",
    club: "Real Madrid",
    nation: "Spain",
    season: "2001/02",
    type: "Home",
    era: "2000s",
    badgeText: "Centenary",
    price: 195,
    currency: "GBP",
    condition: "Deadstock / NWT",
    provenance: "Centenary season clean white Adidas kit, unworn with original tags.",
    features: ["Adidas", "Centenary", "Climacool"],
  },
  {
    id: "netherlands-1988-euro-home",
    club: "Netherlands",
    nation: "Netherlands",
    season: "1988",
    type: "Home",
    era: "1980s",
    badgeText: "Euro 88",
    price: 380,
    currency: "GBP",
    condition: "Mint Vintage",
    provenance: "Original Adidas 1988 European Championship geometric pattern.",
    features: ["Adidas", "Van Basten Era", "Euro 88"],
  },
  {
    id: "juventus-1995-96-away",
    club: "Juventus",
    nation: "Italy",
    season: "1995/96",
    type: "Away",
    era: "1990s",
    badgeText: "Champions League",
    price: 240,
    currency: "GBP",
    condition: "Excellent",
    provenance: "Blue & yellow Kappa star-shoulder design from the 1996 UCL triumph.",
    features: ["Kappa", "Sony Sponsor", "Star Shoulders"],
  },
  {
    id: "barcelona-1996-97-home",
    club: "FC Barcelona",
    nation: "Spain",
    season: "1996/97",
    type: "Home",
    era: "1990s",
    badgeText: "Cup Winners Cup",
    price: 225,
    currency: "GBP",
    condition: "Mint Vintage",
    provenance: "Kappa jacquard weave with Meyba/Kappa era collar.",
    features: ["Kappa", "Jacquard", "Ronaldo 9"],
  },
  {
    id: "liverpool-1984-85-home",
    club: "Liverpool",
    nation: "England",
    season: "1984/85",
    type: "Home",
    era: "1980s",
    badgeText: "First Division",
    price: 275,
    currency: "GBP",
    condition: "Excellent",
    provenance: "Umbro pinstripe Crown Paints home shirt, verified 1980s neck tag.",
    features: ["Umbro", "Crown Paints", "Pinstripe"],
  },
  {
    id: "argentina-1986-world-cup-away",
    club: "Argentina",
    nation: "Argentina",
    season: "1986",
    type: "Away",
    era: "1980s",
    badgeText: "World Cup",
    price: 420,
    currency: "GBP",
    condition: "Match Worn",
    provenance: "Authenticated 1986 Le Coq Sportif away shirt.",
    features: ["Le Coq Sportif", "Mexico 86", "Match Worn"],
  },
  {
    id: "inter-milan-1997-98-third",
    club: "Inter Milan",
    nation: "Italy",
    season: "1997/98",
    type: "Third",
    era: "1990s",
    badgeText: "UEFA Cup",
    price: 235,
    currency: "GBP",
    condition: "Mint Vintage",
    provenance: "Umbro hooped Pirelli third kit worn in the 1998 UEFA Cup final.",
    features: ["Umbro", "Pirelli", "Hooped"],
  },
  {
    id: "bayern-munich-1998-99-home",
    club: "Bayern Munich",
    nation: "Germany",
    season: "1998/99",
    type: "Home",
    era: "1990s",
    badgeText: "Bundesliga",
    price: 185,
    currency: "GBP",
    condition: "Excellent",
    provenance: "Adidas Opel sponsor home shirt with classic navy/red block.",
    features: ["Adidas", "Opel", "Bundesliga"],
  },
  {
    id: "england-1990-world-cup-third",
    club: "England",
    nation: "England",
    season: "1990",
    type: "Third",
    era: "1990s",
    badgeText: "Italia 90",
    price: 250,
    currency: "GBP",
    condition: "Deadstock / NWT",
    provenance: "Umbro Italia 90 sky blue geometric shirt, deadstock.",
    features: ["Umbro", "Italia 90", "Deadstock"],
  },
];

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

export function queryProducts(params: ProductQueryParams): ProductQueryResult {
  const search = (params.search ?? "").trim().toLowerCase();
  const era = params.era ?? "";
  const type = params.type ?? "";
  const condition = params.condition ?? "";
  const limit = Math.max(1, Math.min(24, params.limit ?? 6));
  const requestedPage = Math.max(1, params.page ?? 1);

  const filtered = PRODUCTS_CATALOG.filter((item) => {
    if (era && item.era !== era) return false;
    if (type && item.type !== type) return false;
    if (condition && item.condition !== condition) return false;
    if (search) {
      const haystack = [
        item.club,
        item.nation ?? "",
        item.season,
        item.type,
        item.era,
        item.condition,
        item.provenance,
        ...item.features,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    return true;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const page = Math.min(requestedPage, totalPages);
  const start = (page - 1) * limit;
  const items = filtered.slice(start, start + limit);

  return { items, total, page, limit, totalPages };
}
