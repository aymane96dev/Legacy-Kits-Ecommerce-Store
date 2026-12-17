"use client";

import React from "react";
import { ShieldCheck, Truck } from "lucide-react";
import { Container } from "./container";
import { useLanguage } from "@/context/language-context";

export function AnnouncementBar() {
  const { t } = useLanguage();

  return (
    <div className="bg-charcoal text-cream border-b border-vintage-gold/30 text-xs font-sans tracking-wider py-2">
      <Container size="wide" className="flex items-center justify-between">
        {/* Left: Authentication guarantee */}
        <div className="hidden sm:flex items-center gap-2 text-vintage-gold">
          <ShieldCheck className="w-3.5 h-3.5 text-vintage-gold shrink-0" />
          <span className="text-[11px] font-medium tracking-widest uppercase">
            {t.announcement.auth}
          </span>
        </div>

        {/* Center: Main message */}
        <div className="flex-1 sm:flex-initial text-center text-[11px] uppercase tracking-widest text-[#E3D9C8]">
          <span className="font-semibold text-cream">{t.announcement.dropTitle}</span>: {t.announcement.dropDesc}
        </div>

        {/* Right: Dispatch perk */}
        <div className="hidden md:flex items-center gap-2 text-[#C4B79F] text-[11px] tracking-wider uppercase">
          <Truck className="w-3.5 h-3.5 text-vintage-gold shrink-0" />
          <span>{t.announcement.dispatch}</span>
        </div>
      </Container>
    </div>
  );
}
