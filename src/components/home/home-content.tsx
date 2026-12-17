"use client";

import React from "react";
import { Shield, Sparkles, ArrowRight, Check, History, Award, Compass } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { KitItem } from "@/types";
import { PriceDisplay } from "@/components/common/price-display";
import { AddToBagButton } from "@/components/common/add-to-bag-button";
import { useLanguage } from "@/context/language-context";

const FEATURED_KITS: KitItem[] = [
  {
    id: "lk-001",
    club: "Netherlands National Team",
    season: "1988",
    type: "Home",
    era: "1980s",
    badgeText: "European Champions",
    price: 850,
    currency: "GBP",
    condition: "Mint Vintage",
    provenance: "Adidas Trefoil geometric jacquard masterpiece. Worn during the UEFA Euro 1988 triumph in Munich.",
    features: ["Sublimated Geometric Knit", "Flock Federation Crest", "Made in West Germany"],
  },
  {
    id: "lk-002",
    club: "SSC Napoli",
    season: "1989-1990",
    type: "Away",
    era: "1980s",
    badgeText: "Scudetto Era",
    price: 720,
    currency: "GBP",
    condition: "Mint Vintage",
    provenance: "Ennerre NR sponsor Mars edition from Maradona's second historic Serie A championship season.",
    features: ["Heavyweight Acrylic Weave", "Direct Embroidered Crest", "Painted Mars Sponsor"],
  },
  {
    id: "lk-003",
    club: "Arsenal FC",
    season: "1991-1993",
    type: "Away",
    era: "1990s",
    badgeText: "Bruised Banana Grail",
    price: 690,
    currency: "GBP",
    condition: "Excellent",
    provenance: "The iconic chevron pattern by Adidas with JVC felt sponsor. One of the most sought-after designs in football history.",
    features: ["Iconic Chevron Sublimation", "Felt JVC Sponsor", "Original Trefoil Tagging"],
  },
  {
    id: "lk-004",
    club: "AC Milan",
    season: "1993-1994",
    type: "Home",
    era: "1990s",
    badgeText: "Athens Double Winners",
    price: 540,
    currency: "GBP",
    condition: "Mint Vintage",
    provenance: "Lotto Motta red and black stripes from the legendary 4-0 Champions League final thrashing of Barcelona in Athens.",
    features: ["Sublimated Stella Star", "Motta Felt Logo", "Embossed Lotto Pattern"],
  },
];

export function HomeContent() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col flex-1">
      {/* Hero Section */}
      <section className="relative border-b border-border bg-[#ECE4D4] py-16 md:py-24 overflow-hidden">
        {/* Subtle background heritage watermark */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] flex items-center justify-center font-heading text-[18vw] text-charcoal select-none">
          LEGACY KITS
        </div>

        <Container size="wide" className="relative z-10">
          <div className="max-w-3xl space-y-6">
            {/* Top Eyebrow Tag */}
            <div className="inline-flex items-center gap-2 border border-vintage-gold/80 bg-card px-3 py-1 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-vintage-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#6E5528]">
                {t.home.eyebrow}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading text-5xl sm:text-6xl md:text-8xl tracking-tight text-charcoal leading-[0.95]">
              {t.home.heroLine1} <br />
              <span className="text-primary-red">{t.home.heroLine2}</span>
            </h1>

            {/* Editorial Lead In */}
            <p className="font-editorial italic text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl">
              {t.home.heroSubtitle}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Button variant="primary" size="lg" className="gap-3 shadow-md">
                <span>{t.home.exploreCta}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Button>

              <Button variant="outline" size="lg" className="gap-2">
                <Shield className="w-4 h-4 text-vintage-gold" />
                <span>{t.home.authCta}</span>
              </Button>
            </div>

            {/* Micro Credential Badges */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs font-sans text-muted-foreground uppercase tracking-widest border-t border-border/80">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary-red" />
                <span>{t.home.cred1}</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-vintage-gold" />
                <span>{t.home.cred2}</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-charcoal" />
                <span>{t.home.cred3}</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Eras Strip */}
      <section className="border-b border-border bg-card py-10">
        <Container size="wide">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-vintage-gold font-sans font-semibold">
                {t.home.erasEyebrow}
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl tracking-wider text-charcoal mt-1">
                {t.home.erasTitle}
              </h2>
            </div>
            <p className="text-xs font-sans text-muted-foreground uppercase tracking-widest">
              {t.home.erasSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.home.eras.map((era) => (
              <div
                key={era.era}
                className="group border border-border p-6 bg-background hover:border-vintage-gold hover:bg-[#FAF4E8] transition-all duration-200 cursor-pointer"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-heading text-3xl text-primary-red group-hover:text-charcoal transition-colors">
                    {era.era}
                  </span>
                  <History className="w-4 h-4 text-vintage-gold group-hover:rotate-45 transition-transform" />
                </div>
                <h3 className="font-heading text-xl text-charcoal tracking-wide mb-1">
                  {era.title}
                </h3>
                <p className="text-xs font-sans text-muted-foreground leading-relaxed">
                  {era.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Collection Grid */}
      <section className="py-16 md:py-24 bg-background">
        <Container size="wide">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 border-b border-border pb-6">
            <div>
              <div className="flex items-center gap-2 text-vintage-gold text-xs uppercase tracking-[0.25em] font-sans font-semibold">
                <Award className="w-4 h-4" />
                <span>{t.home.featuredEyebrow}</span>
              </div>
              <h2 className="font-heading text-4xl sm:text-5xl tracking-wider text-charcoal mt-1">
                {t.home.featuredTitle}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="charcoal" size="sm">
                {t.home.viewAll}
              </Button>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_KITS.map((kit) => (
              <Card key={kit.id} className="flex flex-col h-full group bg-card">
                {/* Visual Header / Mock jersey canvas */}
                <div className="relative aspect-3/4 bg-[#EAE0CD] border-b border-border flex flex-col items-center justify-center p-6 overflow-hidden">
                  <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
                    <Badge variant="gold">{kit.era}</Badge>
                    {kit.badgeText && <Badge variant="primary">{kit.badgeText}</Badge>}
                  </div>

                  <div className="absolute top-3 right-3 z-10">
                    <Badge variant="vintage">{kit.condition}</Badge>
                  </div>

                  {/* Stylized jersey display placard */}
                  <div className="flex flex-col items-center justify-center text-center p-4 border border-charcoal/15 bg-background/80 w-full h-full">
                    <span className="font-heading text-5xl text-charcoal/20 group-hover:text-primary-red/30 transition-colors">
                      {kit.season.split("-")[0]}
                    </span>
                    <span className="font-heading text-xl text-charcoal tracking-widest mt-1">
                      {kit.club}
                    </span>
                    <span className="text-[10px] uppercase font-sans tracking-[0.2em] text-muted-foreground mt-0.5">
                      {kit.type} {t.home.shirtSuffix}
                    </span>
                  </div>
                </div>

                <CardHeader>
                  <CardTitle>{kit.club}</CardTitle>
                  <CardDescription className="text-xs font-semibold text-charcoal">
                    {kit.season} • {kit.type} {t.home.kitSuffix}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex-1 space-y-3">
                  <p className="text-xs text-muted-foreground font-sans line-clamp-3 leading-relaxed">
                    {kit.provenance}
                  </p>
                  <ul className="space-y-1">
                    {kit.features.map((feat) => (
                      <li key={feat} className="text-[11px] text-[#635B4E] font-sans flex items-center gap-1.5">
                        <span className="w-1 h-1 bg-vintage-gold rounded-full" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="flex items-center justify-between border-t border-border pt-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground block font-sans">
                      {t.home.archivalValue}
                    </span>
                    <PriceDisplay amountInGbp={kit.price} className="text-2xl text-charcoal block" />
                  </div>

                  <AddToBagButton kit={kit} />
                </CardFooter>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* The Heritage Guarantee Editorial Section */}
      <section className="bg-charcoal text-cream py-16 md:py-20 border-t border-vintage-gold/30">
        <Container size="narrow" className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 border border-vintage-gold/50 px-4 py-1.5">
            <Compass className="w-4 h-4 text-vintage-gold" />
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-vintage-gold font-semibold">
              {t.home.standardBadge}
            </span>
          </div>

          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-wide text-cream">
            {t.home.standardTitle}
          </h2>

          <p className="font-editorial italic text-base sm:text-lg text-[#CCC2AF] leading-relaxed max-w-xl mx-auto">
            {t.home.standardQuote}
          </p>

          <div className="pt-4 flex justify-center gap-4">
            <Button variant="gold" size="lg">
              {t.home.standardCta}
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
