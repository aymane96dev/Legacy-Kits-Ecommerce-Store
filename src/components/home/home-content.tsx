"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Shield, Sparkles, ArrowRight, Check, History, Award, Compass } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { KitItem } from "@/types";
import { PriceDisplay } from "@/components/common/price-display";
import { AddToBagButton } from "@/components/common/add-to-bag-button";
import { FavoriteButton } from "@/components/common/favorite-button";
import { useLanguage } from "@/context/language-context";

export function HomeContent() {
  const { t } = useLanguage();
  const [featuredKits, setFeaturedKits] = useState<KitItem[]>([]);

  useEffect(() => {
    fetch("/api/products?limit=4")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Failed to fetch"))))
      .then((data) => {
        if (Array.isArray(data.items)) {
          setFeaturedKits(data.items);
        }
      })
      .catch(() => { });
  }, []);

  return (
    <div className="flex flex-col flex-1">
      {/* Hero Section */}
      <section className="relative border-b border-border bg-[#ECE4D4] py-16 md:py-24 overflow-hidden">
        {/* Responsive Hero Background Image */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[url('/images/hero-kits.jpg')] bg-cover bg-center scale-105 blur-[3px]"
        />
        {/* Theme-compatible #ECE4D4 overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#ECE4D4]/75 backdrop-blur-[2px]"
        />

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
              <Link href="/products">
                <Button variant="primary" size="lg" className="gap-3 shadow-md">
                  <span>{t.home.exploreCta}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Button>
              </Link>

              <Link href="/12-point-auth">
                <Button variant="outline" size="lg" className="gap-2">
                  <Shield className="w-4 h-4 text-vintage-gold" />
                  <span>{t.home.authCta}</span>
                </Button>
              </Link>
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
                className="group relative overflow-hidden border border-border p-6 bg-[#ECE4D4] hover:border-vintage-gold transition-all duration-200 cursor-pointer"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-cover bg-center scale-105 blur-[3px] transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundImage: `url('/images/eras/${era.era}.jpg')` }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#ECE4D4]/75 backdrop-blur-[2px] group-hover:bg-[#ECE4D4]/65 transition-colors duration-200"
                />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-heading text-3xl text-primary-red group-hover:text-charcoal transition-colors">
                      {era.era}
                    </span>
                    <History className="w-4 h-4 text-primary-red group-hover:rotate-45 transition-transform" />
                  </div>
                  <h3 className="font-heading text-xl text-charcoal tracking-wide mb-1">
                    {era.title}
                  </h3>
                  <p className="text-xs font-sans text-muted-foreground leading-relaxed">
                    {era.desc}
                  </p>
                </div>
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
              <Link href="/products">
                <Button className="cursor-pointer" variant="charcoal" size="sm">
                  {t.home.viewAll}
                </Button>
              </Link>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredKits.map((kit) => (
              <Card key={kit.id} className="flex flex-col h-full group bg-card">
                {/* Visual Header / Kit image or mock jersey canvas */}
                <div className="relative aspect-3/4 bg-[#EAE0CD] border-b border-border flex flex-col items-center justify-center overflow-hidden">
                  <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
                    <Badge variant="gold">{kit.era}</Badge>
                    {kit.badgeText && <Badge variant="primary">{kit.badgeText}</Badge>}
                  </div>

                  <div className="absolute top-3 right-3 z-10">
                    <Badge variant="vintage">{kit.condition}</Badge>
                  </div>

                  <FavoriteButton
                    kit={kit}
                    className="absolute bottom-3 right-3 z-10 backdrop-blur-xs"
                  />

                  {kit.imageUrl ? (
                    <img
                      src={kit.imageUrl}
                      alt={`${kit.club} ${kit.season} ${kit.type} kit`}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    /* Stylized jersey display placard */
                    <div className="p-6 w-full h-full">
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
                  )}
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

                <CardFooter className="flex flex-col items-stretch gap-3 border-t border-border pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-[#143728] border border-[#B4995E]/70 shadow-sm whitespace-nowrap shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ECC070] shrink-0" aria-hidden="true" />
                      <PriceDisplay
                        amountInGbp={kit.price}
                        className="font-heading text-[20px] font-bold tracking-wide text-[#FCF9F5] tabular-nums leading-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      href={`/products/${kit.id}`}
                      className="px-4 py-2.5 rounded-lg border border-[#DCDAD6] bg-[#FCF9F5] hover:bg-[#F7F4EF] hover:border-[#163829] text-[#163829] text-[11.5px] font-semibold tracking-wider uppercase inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
                    >
                      <span>More Details</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                    <AddToBagButton kit={kit} className="w-full justify-center whitespace-nowrap" />
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* The Heritage Guarantee Editorial Section */}
      <section className="bg-background border-t border-border text-[#1C1C1A] px-8 py-16 md:py-20">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 border border-[#B18B40]/70 bg-[#FCF9F5]/70 px-4 py-1.5 mb-7">
            <Compass className="w-[15px] h-[15px] text-[#5E4200]" />
            <span className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5E4200]">
              {t.home.standardBadge}
            </span>
          </div>

          <h2 className="font-heading text-3xl md:text-[46px] font-semibold tracking-[0.03em] uppercase text-[#1C1C1A] leading-tight mb-5">
            {t.home.standardTitle}
          </h2>

          <p className="font-editorial italic text-lg md:text-[20px] text-[#414844] leading-relaxed max-w-[44rem] mb-9 text-pretty">
            {t.home.standardQuote}
          </p>

          <Link
            href="/12-point-auth"
            className="inline-flex items-center justify-center bg-[#B4995E] hover:bg-[#C5AA6E] text-[#141412] font-sans text-xs font-semibold tracking-[0.16em] uppercase px-8 py-4 transition-colors focus:outline-none focus:ring-2 focus:ring-[#5E4200] focus:ring-offset-2 focus:ring-offset-background"
          >
            {t.home.standardCta}
          </Link>
        </div>
      </section>
    </div>
  );
}
