"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  Settings,
  LogOut,
  User,
  ReceiptText,
  Heart,
  ShieldCheck,
} from "lucide-react";
import { Container } from "./container";
import { Navbar } from "./navbar";
import { Logo } from "@/components/common/logo";
import { Button } from "@/components/ui/button";
import { CurrencySelector } from "./currency-selector";
import { CartDropdown } from "./cart-dropdown";
import { SearchDropdown } from "./search-dropdown";
import { FavoritesDropdown } from "./favorites-dropdown";
import { LanguageSelector } from "./language-selector";
import { useLanguage } from "@/context/language-context";
import { useAuth } from "@/context/auth-context";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { t } = useLanguage();
  const { user, isLoading, logout } = useAuth();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (logoutModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [logoutModalOpen]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      setLogoutModalOpen(false);
      router.push("/");
      router.refresh();
    } finally {
      setIsLoggingOut(false);
    }
  };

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
            <LanguageSelector />
          </div>
        </div>

        {/* Center: Brand Mark */}
        <Logo className="py-0" />

        {/* Right: Quick actions (Search, Wishlist, Bag, Auth) */}
        <div className="flex items-center gap-1 sm:gap-2">
          <SearchDropdown />

          <FavoritesDropdown />

          <CartDropdown />

          {!isLoading &&
            (user ? (
              <div ref={userMenuRef} className="relative ml-1">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  aria-expanded={userMenuOpen}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-full border border-[#DCDAD6] bg-[#F7F4EF] hover:bg-[#F1EDE9] hover:border-[#B4995E]/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163829]"
                >
                  <span className="w-7 h-7 rounded-full bg-[#143728] text-[#FCF9F5] font-heading text-[11px] font-semibold tracking-[0.08em] flex items-center justify-center ring-1 ring-[#B4995E]/60 shrink-0 uppercase">
                    {user.fullName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                  <span className="hidden md:inline-block text-[12px] font-semibold text-[#1C1C1A] tracking-[0.02em]">
                    {user.fullName}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#414844] transition-transform ${
                      userMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {userMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2.5 w-72 bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl shadow-[0_18px_40px_-12px_rgba(20,55,40,0.22)] overflow-hidden z-40"
                  >
                    {/* Top Pitch Accent */}
                    <div className="h-1 w-full bg-[#143728]" />

                    {/* User Identity Header */}
                    <div className="px-4 py-3.5 bg-[#F7F4EF]/70 border-b border-[#DCDAD6] flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#143728] text-[#FCF9F5] font-heading text-sm font-semibold tracking-[0.08em] flex items-center justify-center ring-2 ring-[#B4995E]/50 shrink-0 uppercase">
                        {user.fullName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[13px] font-semibold text-[#1C1C1A] truncate">
                            {user.fullName}
                          </p>
                          <span className="shrink-0 inline-flex items-center px-2 py-0.5 rounded-full bg-[#FCF9F5] border border-[#B4995E]/60 text-[9px] font-semibold tracking-[0.14em] uppercase text-[#5E4200]">
                            VAULT
                          </span>
                        </div>
                        <p className="text-[11.5px] text-[#414844] truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    {/* Primary Navigation Links */}
                    <div className="py-1.5">
                      <Link
                        href="/profile"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-[#1C1C1A] hover:bg-[#F1EDE9] transition-colors"
                      >
                        <User className="w-[18px] h-[18px] text-[#163829]" />
                        <span className="flex-1">My Profile &amp; Sizing</span>
                      </Link>

                      <Link
                        href="/orders"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-[#1C1C1A] hover:bg-[#F1EDE9] transition-colors"
                      >
                        <ReceiptText className="w-[18px] h-[18px] text-[#163829]" />
                        <span className="flex-1">Order History</span>
                      </Link>

                      <Link
                        href="/favorites"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-[#1C1C1A] hover:bg-[#F1EDE9] transition-colors"
                      >
                        <Heart className="w-[18px] h-[18px] text-[#163829]" />
                        <span className="flex-1">Saved Kits</span>
                      </Link>

                      <Link
                        href="/12-point-auth"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-[#1C1C1A] hover:bg-[#F1EDE9] transition-colors"
                      >
                        <ShieldCheck className="w-[18px] h-[18px] text-[#5E4200]" />
                        <span className="flex-1">Provenance Certificates</span>
                      </Link>
                    </div>

                    <div className="border-t border-[#DCDAD6] py-1.5">
                      <Link
                        href="/settings"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-[#1C1C1A] hover:bg-[#F1EDE9] transition-colors"
                      >
                        <Settings className="w-[18px] h-[18px] text-[#414844]" />
                        <span className="flex-1">Account Settings</span>
                      </Link>
                    </div>

                    <div className="border-t border-[#DCDAD6] py-1.5 bg-[#F7F4EF]/40">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setUserMenuOpen(false);
                          setLogoutModalOpen(true);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] font-semibold text-[#BA172B] hover:bg-[#BA172B]/10 transition-colors text-left"
                      >
                        <LogOut className="w-[18px] h-[18px]" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-1.5 ml-1">
                <Link
                  href="/login"
                  className="px-2.5 py-1.5 text-[11px] font-sans uppercase tracking-widest text-[#1C1C1A] border border-[#DCDAD6] hover:bg-vintage-gold hover:text-black hover:border-vintage-gold rounded-md transition-colors whitespace-nowrap"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="px-2.5 py-1.5 text-[11px] font-sans uppercase tracking-widest bg-[#143728] hover:bg-[#002114] text-[#FCF9F5] rounded-md transition-colors whitespace-nowrap"
                >
                  Sign Up
                </Link>
              </div>
            ))}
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
      {/* Logout Confirmation Modal */}
      {logoutModalOpen &&
        user &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
            className="fixed inset-0 z-[100] bg-[#143728]/35 backdrop-blur-md flex items-center justify-center p-6"
          >
            <div className="w-full max-w-[440px] bg-[#FCF9F5] border border-[#DCDAD6] rounded-2xl shadow-[0_24px_60px_-15px_rgba(20,55,40,0.38)] overflow-hidden relative">
              {/* Top Heritage Pitch Accent Strip */}
              <div className="h-1.5 w-full bg-[#143728]" />

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setLogoutModalOpen(false)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-[#414844] hover:text-[#1C1C1A] hover:bg-[#F1EDE9] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163829]"
              >
                <X className="w-[18px] h-[18px]" />
              </button>

              <div className="p-8 text-center">
                {/* Icon Badge */}
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-[#BA172B]/10 border border-[#BA172B]/20 flex items-center justify-center text-[#BA172B]">
                  <LogOut className="w-[26px] h-[26px]" />
                </div>

                {/* Eyebrow */}
                <p className="font-sans text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#5E4200] mb-2">
                  SESSION SECURITY
                </p>

                {/* Title */}
                <h2
                  id="logout-title"
                  className="font-heading text-2xl sm:text-[28px] font-semibold tracking-[0.04em] uppercase text-[#1C1C1A] leading-tight mb-3"
                >
                  SIGN OUT OF ARCHIVE?
                </h2>

                {/* Description */}
                <p className="font-serif italic text-[15px] text-[#414844] leading-relaxed max-w-sm mx-auto mb-6">
                  Your saved kits and shopping bag items will remain safely preserved in your account until you return.
                </p>

                {/* Signed-in Account Summary Pill */}
                <div className="bg-[#F7F4EF] border border-[#DCDAD6] rounded-xl px-4 py-3 mb-7 flex items-center gap-3 text-left">
                  <div className="w-9 h-9 rounded-full bg-[#143728] text-[#FCF9F5] font-heading text-xs font-semibold tracking-[0.08em] flex items-center justify-center ring-1 ring-[#B4995E]/60 shrink-0 uppercase">
                    {user.fullName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[13px] font-semibold text-[#1C1C1A] truncate">
                        {user.fullName}
                      </p>
                      <span className="shrink-0 inline-flex items-center px-2 py-0.5 rounded-full bg-[#FCF9F5] border border-[#B4995E]/60 text-[9px] font-semibold tracking-[0.14em] uppercase text-[#5E4200]">
                        VAULT
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[#414844] truncate">
                      {user.email}
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setLogoutModalOpen(false)}
                    className="flex-1 py-3 px-4 rounded-lg border border-[#DCDAD6] bg-transparent hover:bg-[#F1EDE9] text-[#1C1C1A] font-sans text-xs font-semibold tracking-[0.14em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163829]"
                  >
                    STAY SIGNED IN
                  </button>
                  <button
                    type="button"
                    disabled={isLoggingOut}
                    onClick={handleLogout}
                    className="flex-1 py-3 px-4 rounded-lg bg-[#BA172B] hover:bg-[#93001B] disabled:opacity-60 active:scale-[0.99] text-white font-sans text-xs font-semibold tracking-[0.14em] uppercase shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BA172B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCF9F5]"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>{isLoggingOut ? "SIGNING OUT..." : "SIGN OUT"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
}
