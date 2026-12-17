"use client";

import React from "react";
import Link from "next/link";
import { Container } from "./container";
import { ShieldCheck, Award, RefreshCcw, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-charcoal text-cream border-t-2 border-vintage-gold/40 mt-auto">
      {/* Provenance & Authenticity Banner */}
      <div className="border-b border-[#2C2C2C] bg-[#121212] py-8">
        <Container size="wide">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="flex items-start gap-3.5 justify-center md:justify-start">
              <div className="p-2.5 rounded-none border border-vintage-gold/50 bg-[#1A1A1A] text-vintage-gold shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading text-lg tracking-wider text-cream">
                  {t.footer.authTitle}
                </h4>
                <p className="text-xs text-[#A89F8F] font-sans mt-0.5 leading-relaxed">
                  {t.footer.authDesc}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 justify-center md:justify-start">
              <div className="p-2.5 rounded-none border border-vintage-gold/50 bg-[#1A1A1A] text-vintage-gold shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading text-lg tracking-wider text-cream">
                  {t.footer.guaranteeTitle}
                </h4>
                <p className="text-xs text-[#A89F8F] font-sans mt-0.5 leading-relaxed">
                  {t.footer.guaranteeDesc}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 justify-center md:justify-start">
              <div className="p-2.5 rounded-none border border-vintage-gold/50 bg-[#1A1A1A] text-vintage-gold shrink-0">
                <RefreshCcw className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading text-lg tracking-wider text-cream">
                  {t.footer.packingTitle}
                </h4>
                <p className="text-xs text-[#A89F8F] font-sans mt-0.5 leading-relaxed">
                  {t.footer.packingDesc}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Footer Links */}
      <Container size="wide" className="py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Brand Manifesto */}
          <div className="lg:col-span-2 space-y-4">
            <div className="space-y-1">
              <span className="font-heading text-3xl tracking-wider text-cream">
                LEGACY <span className="text-primary-red">KITS</span>
              </span>
              <p className="text-[10px] tracking-[0.25em] text-vintage-gold uppercase font-sans font-medium">
                {t.footer.locationTag}
              </p>
            </div>
            <p className="text-xs text-[#A89F8F] font-editorial italic leading-relaxed max-w-sm">
              {t.footer.manifesto}
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-vintage-gold font-sans uppercase tracking-widest">
              <CheckCircle2 className="w-4 h-4 text-vintage-gold" />
              <span>{t.footer.dealersSince}</span>
            </div>
          </div>

          {/* Column 2: Eras */}
          <div className="space-y-3">
            <h5 className="font-heading text-base tracking-widest text-vintage-gold">
              {t.footer.colEras}
            </h5>
            <ul className="space-y-2 text-xs font-sans text-[#C2B7A3]">
              <li>
                <Link href="/era/70s" className="hover:text-cream transition-colors">
                  {t.footer.eraLinks[0]}
                </Link>
              </li>
              <li>
                <Link href="/era/80s" className="hover:text-cream transition-colors">
                  {t.footer.eraLinks[1]}
                </Link>
              </li>
              <li>
                <Link href="/era/90s" className="hover:text-cream transition-colors">
                  {t.footer.eraLinks[2]}
                </Link>
              </li>
              <li>
                <Link href="/era/00s" className="hover:text-cream transition-colors">
                  {t.footer.eraLinks[3]}
                </Link>
              </li>
              <li>
                <Link href="/grails" className="hover:text-cream transition-colors">
                  {t.footer.eraLinks[4]}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: The Vault */}
          <div className="space-y-3">
            <h5 className="font-heading text-base tracking-widest text-vintage-gold">
              {t.footer.colVault}
            </h5>
            <ul className="space-y-2 text-xs font-sans text-[#C2B7A3]">
              <li>
                <Link href="/about" className="hover:text-cream transition-colors">
                  {t.footer.vaultLinks[0]}
                </Link>
              </li>
              <li>
                <Link href="/grading" className="hover:text-cream transition-colors">
                  {t.footer.vaultLinks[1]}
                </Link>
              </li>
              <li>
                <Link href="/care" className="hover:text-cream transition-colors">
                  {t.footer.vaultLinks[2]}
                </Link>
              </li>
              <li>
                <Link href="/sell" className="hover:text-cream transition-colors">
                  {t.footer.vaultLinks[3]}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-cream transition-colors">
                  {t.footer.vaultLinks[4]}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Archival Gazette Newsletter */}
          <div className="space-y-3">
            <h5 className="font-heading text-base tracking-widest text-vintage-gold">
              {t.footer.gazetteTitle}
            </h5>
            <p className="text-xs text-[#A89F8F] font-sans leading-relaxed">
              {t.footer.gazetteDesc}
            </p>
            <form className="space-y-2 pt-1">
              <div className="flex">
                <input
                  type="email"
                  placeholder={t.footer.emailPlaceholder}
                  className="w-full bg-[#202020] border border-border/40 px-3 py-2 text-xs text-cream placeholder-[#777064] focus:outline-none focus:border-vintage-gold font-sans"
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  className="rounded-none px-3 font-sans"
                >
                  <Send className="w-3.5 h-3.5" />
                </Button>
              </div>
              <span className="text-[10px] text-[#7A7264] block font-sans">
                {t.footer.gazetteNote}
              </span>
            </form>
          </div>
        </div>
      </Container>

      {/* Bottom Sub-footer */}
      <div className="border-t border-[#262626] bg-[#0E0E0E] py-5">
        <Container size="wide" className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-[#857B6B]">
          <div>{t.footer.copyright}</div>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="hover:text-cream transition-colors">
              {t.footer.terms}
            </Link>
            <Link href="/privacy" className="hover:text-cream transition-colors">
              {t.footer.privacy}
            </Link>
            <Link href="/cookies" className="hover:text-cream transition-colors">
              {t.footer.cookies}
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
