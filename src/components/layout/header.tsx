"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Heart, Menu, X, Shield } from "lucide-react";
import { Container } from "./container";
import { Navbar } from "./navbar";
import { Logo } from "@/components/common/logo";
import { Button } from "@/components/ui/button";
import { CurrencySelector } from "./currency-selector";
import { CartDropdown } from "./cart-dropdown";
import { LanguageSelector } from "./language-selector";
import { useLanguage } from "@/context/language-context";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 w-full bg-background/95 backdrop-blur-md border-b border-border shadow-xs">
      {/* Masthead section */}
      <Container size="wide" className="flex items-center justify-between py-2 md:py-3">
        {/* Left: Mobile trigger & currency/auth indicator */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden h-9 w-9 text-charcoal hover:bg-black/5"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>

          <div className="hidden sm:flex items-center gap-2 text-xs font-sans text-muted-foreground uppercase tracking-widest pl-1">
            <CurrencySelector />
            <span className="text-border">|</span>
            <span className="flex items-center gap-1 text-[11px] text-[#6E5528]">
              <Shield className="w-3.5 h-3.5 text-vintage-gold" />
              <span>{t.header.vaultCertified}</span>
            </span>
          </div>
        </div>

        {/* Center: Brand Mark */}
        <Logo className="py-0" />

        {/* Right: Quick actions (Language, Search, Wishlist, Bag) */}
        <div className="flex items-center gap-1 sm:gap-2">
          <LanguageSelector />

          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 text-charcoal hover:text-primary-red transition-colors"
            aria-label={t.header.searchLabel}
          >
            <Search className="w-4 h-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="hidden sm:flex h-9 w-9 text-charcoal hover:text-primary-red transition-colors relative"
            aria-label={t.header.savedLabel}
          >
            <Heart className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-vintage-gold rounded-full" />
          </Button>

          <CartDropdown />
        </div>
      </Container>

      {/* Desktop secondary navigation bar with heritage double rule */}
      <div className="border-t border-border/70 hidden lg:block bg-card/40">
        <Container size="wide">
          <Navbar />
        </Container>
      </div>

      {/* Mobile drawer navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-card px-6 py-6 space-y-4 animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-1 border-b border-border/70 pb-4">
            <Link
              href="/archive"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 uppercase tracking-widest font-heading text-2xl text-charcoal hover:text-primary-red transition-colors"
            >
              {t.nav.fullArchive}
            </Link>
            <Link
              href="/clubs"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 uppercase tracking-widest font-heading text-2xl text-charcoal hover:text-primary-red transition-colors"
            >
              {t.nav.clubs}
            </Link>
            <Link
              href="/nations"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 uppercase tracking-widest font-heading text-2xl text-charcoal hover:text-primary-red transition-colors"
            >
              {t.nav.nationalIcons}
            </Link>
            <Link
              href="/era/80s-90s"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 uppercase tracking-widest font-heading text-2xl text-charcoal hover:text-primary-red transition-colors"
            >
              {t.nav.goldenEra}
            </Link>
            <Link
              href="/grails"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 uppercase tracking-widest font-heading text-2xl text-charcoal hover:text-primary-red transition-colors"
            >
              {t.nav.grails}
            </Link>
            <Link
              href="/stories"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 uppercase tracking-widest font-heading text-2xl text-charcoal hover:text-primary-red transition-colors"
            >
              {t.nav.provenanceAuth}
            </Link>
          </div>

          <div className="pt-3 border-t border-border/70 space-y-3">
            <CurrencySelector variant="mobile" />
            <div className="flex items-center justify-between text-xs font-sans text-muted-foreground uppercase tracking-widest pt-1">
              <span>{t.header.provenanceStandard}</span>
              <span className="text-vintage-gold font-semibold">{t.header.handVerified}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
