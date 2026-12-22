"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { NavItem } from "@/types";
import { useLanguage } from "@/context/language-context";

function isNavItemActive(
  href: string,
  pathname: string,
  searchParams: ReturnType<typeof useSearchParams>
): boolean {
  const [targetPath, queryString] = href.split("?");
  if (pathname !== targetPath) return false;

  if (!queryString) {
    return (
      !searchParams.get("category") &&
      !searchParams.get("era") &&
      !searchParams.get("condition") &&
      !searchParams.get("provenance")
    );
  }

  const targetParams = new URLSearchParams(queryString);
  for (const [key, value] of targetParams.entries()) {
    if (searchParams.get(key) !== value) return false;
  }
  return true;
}

function NavbarContent({ className }: { className?: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { t } = useLanguage();

  const navItems: NavItem[] = [
    { label: t.nav.archive, href: "/products" },
    { label: t.nav.clubs, href: "/products?category=clubs" },
    { label: t.nav.nations, href: "/products?category=nations" },
    { label: t.nav.goldenEra, href: "/products?era=1980s-1990s", badge: t.nav.badgeRare },
    { label: t.nav.grails, href: "/products?condition=Match+Worn", badge: t.nav.badgeVerified },
    { label: t.nav.stories, href: "/products?provenance=true" },
  ];

  return (
    <nav className={cn("hidden lg:flex items-center justify-center gap-8 py-2.5", className)}>
      {navItems.map((item) => {
        const isActive = isNavItemActive(item.href, pathname, searchParams);
        const isVerifiedBadge = item.badge === t.nav.badgeVerified;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "group relative text-xs uppercase tracking-[0.2em] font-sans font-medium transition-colors py-1 flex items-center gap-1.5",
              isActive
                ? "text-primary-red font-semibold"
                : "text-charcoal hover:text-primary-red"
            )}
          >
            <span>{item.label}</span>
            {item.badge && (
              <span
                className={cn(
                  "text-[9px] px-1.5 py-0.2 tracking-wider uppercase font-semibold",
                  isVerifiedBadge
                    ? "bg-[#1B3624] text-[#E0F2E7] border border-[#2D5A3C]"
                    : "bg-vintage-gold/20 text-[#6B5424] border border-vintage-gold/40"
                )}
              >
                {item.badge}
              </span>
            )}
            <span
              className={cn(
                "absolute bottom-0 left-0 h-[1.5px] w-full bg-primary-red transition-transform duration-200 origin-left scale-x-0 group-hover:scale-x-100",
                isActive && "scale-x-100"
              )}
            />
          </Link>
        );
      })}
    </nav>
  );
}

export function Navbar({ className }: { className?: string }) {
  return (
    <Suspense fallback={<div className={cn("hidden lg:flex items-center justify-center py-2.5 h-[38px]", className)} />}>
      <NavbarContent className={className} />
    </Suspense>
  );
}
