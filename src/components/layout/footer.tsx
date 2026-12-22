"use client";

import React from "react";
import Link from "next/link";
import { Container } from "./container";
import { ShieldCheck, Award, RefreshCcw, Send, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="w-full mt-auto font-sans">
      {/* SECTION 1: 3-Column Trust & Authentication Bar (Original Black / Dark Charcoal) */}
      <section className="bg-[#131310] border-y border-[#262520] py-11">
        <Container size="wide">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Item 1 */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 shrink-0 bg-[#1A1A16] border border-[#3A372E] flex items-center justify-center text-[#C8AD70]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-heading text-sm font-semibold tracking-[0.08em] uppercase text-[#F5F3EE]">
                  {t.footer.authTitle}
                </h3>
                <p className="text-[13px] text-[#9E9A90] leading-relaxed">
                  {t.footer.authDesc}
                </p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 shrink-0 bg-[#1A1A16] border border-[#3A372E] flex items-center justify-center text-[#C8AD70]">
                <Award className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-heading text-sm font-semibold tracking-[0.08em] uppercase text-[#F5F3EE]">
                  {t.footer.guaranteeTitle}
                </h3>
                <p className="text-[13px] text-[#9E9A90] leading-relaxed">
                  {t.footer.guaranteeDesc}
                </p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 shrink-0 bg-[#1A1A16] border border-[#3A372E] flex items-center justify-center text-[#C8AD70]">
                <RefreshCcw className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-heading text-sm font-semibold tracking-[0.08em] uppercase text-[#F5F3EE]">
                  {t.footer.packingTitle}
                </h3>
                <p className="text-[13px] text-[#9E9A90] leading-relaxed">
                  {t.footer.packingDesc}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 2: Main Footer Navigation & Newsletter (Deep Heritage Pitch Green) */}
      <section className="bg-[#143728] text-[#DDE4DE] py-14 md:py-16">
        <Container size="wide">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1.15fr] gap-10">
            {/* Brand Column */}
            <div className="flex flex-col gap-5 pr-4">
              <div>
                <div className="font-heading text-2xl font-bold tracking-[0.06em] uppercase leading-none mb-2">
                  <span className="text-[#FCF9F5]">LEGACY</span>{" "}
                  <span className="text-[#FF5359]">KITS</span>
                </div>
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#ECC070]">
                  {t.footer.locationTag}
                </p>
              </div>

              <p className="font-editorial italic text-[14px] leading-relaxed text-[#DDE4DE]/90 max-w-sm">
                {t.footer.manifesto}
              </p>

              <div className="inline-flex items-center gap-2 text-[#ECC070] pt-1">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span className="text-[10.5px] font-semibold tracking-[0.16em] uppercase">
                  {t.footer.dealersSince}
                </span>
              </div>
            </div>

            {/* Column 2: By Golden Era */}
            <div className="flex flex-col gap-4">
              <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#ECC070]">
                {t.footer.colEras}
              </h4>
              <ul className="flex flex-col gap-2.5 text-[13.5px] text-[#DDE4DE]">
                <li>
                  <Link href="/products?era=1970s" className="hover:text-white transition-colors">
                    {t.footer.eraLinks[0]}
                  </Link>
                </li>
                <li>
                  <Link href="/products?era=1980s" className="hover:text-white transition-colors">
                    {t.footer.eraLinks[1]}
                  </Link>
                </li>
                <li>
                  <Link href="/products?era=1990s" className="hover:text-white transition-colors">
                    {t.footer.eraLinks[2]}
                  </Link>
                </li>
                <li>
                  <Link href="/products?era=2000s" className="hover:text-white transition-colors">
                    {t.footer.eraLinks[3]}
                  </Link>
                </li>
                <li>
                  <Link href="/products?condition=Match+Issue" className="hover:text-white transition-colors">
                    {t.footer.eraLinks[4]}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: The Vault */}
            <div className="flex flex-col gap-4">
              <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#ECC070]">
                {t.footer.colVault}
              </h4>
              <ul className="flex flex-col gap-2.5 text-[13.5px] text-[#DDE4DE]">
                <li>
                  <Link href="/12-point-auth" className="hover:text-white transition-colors">
                    {t.footer.vaultLinks[0]}
                  </Link>
                </li>
                <li>
                  <Link href="/grading" className="hover:text-white transition-colors">
                    {t.footer.vaultLinks[1]}
                  </Link>
                </li>
                <li>
                  <Link href="/care" className="hover:text-white transition-colors">
                    {t.footer.vaultLinks[2]}
                  </Link>
                </li>
                <li>
                  <Link href="/sell" className="hover:text-white transition-colors">
                    {t.footer.vaultLinks[3]}
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-white transition-colors">
                    {t.footer.vaultLinks[4]}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: The Archival Gazette */}
            <div className="flex flex-col gap-4">
              <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#ECC070]">
                {t.footer.gazetteTitle}
              </h4>
              <p className="text-[13px] leading-relaxed text-[#DDE4DE]/90">
                {t.footer.gazetteDesc}
              </p>
              <form
                className="flex items-stretch w-full"
                onSubmit={(e) => e.preventDefault()}
              >
                <label htmlFor="gazette-email" className="sr-only">
                  {t.footer.emailPlaceholder}
                </label>
                <input
                  id="gazette-email"
                  type="email"
                  placeholder={t.footer.emailPlaceholder}
                  className="w-full bg-[#002114] border border-[#2C4D3D] text-[#FCF9F5] placeholder-[#8FB39F] text-[13px] px-3.5 py-2.5 focus:outline-none focus:border-[#ECC070] focus:ring-1 focus:ring-[#ECC070]"
                />
                <button
                  type="submit"
                  aria-label={t.footer.gazetteTitle}
                  className="bg-[#BA172B] hover:bg-[#93001B] text-white px-4 flex items-center justify-center transition-colors shrink-0 focus:outline-none focus:ring-2 focus:ring-[#ECC070]"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              <p className="text-[11px] text-[#AACFBA]">
                {t.footer.gazetteNote}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 3: Bottom Legal Bar (Preserved Original Obsidian Color) */}
      <section className="bg-[#0E0E0C] border-t border-[#22221E] py-5">
        <Container
          size="wide"
          className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#8C8980]"
        >
          <p>{t.footer.copyright}</p>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="hover:text-[#C9C6C2] transition-colors">
              {t.footer.terms}
            </Link>
            <Link href="/privacy" className="hover:text-[#C9C6C2] transition-colors">
              {t.footer.privacy}
            </Link>
            <Link href="/cookies" className="hover:text-[#C9C6C2] transition-colors">
              {t.footer.cookies}
            </Link>
          </div>
        </Container>
      </section>
    </footer>
  );
}
