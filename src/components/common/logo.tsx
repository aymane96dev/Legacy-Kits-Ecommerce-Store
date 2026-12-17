import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  variant?: "default" | "compact" | "hero";
  priority?: boolean;
}

export function Logo({
  className,
  variant = "default",
  priority = true,
}: LogoProps) {
  const sizeClasses = {
    compact: "h-12 sm:h-14",
    default: "h-16 sm:h-[72px] md:h-[84px]",
    hero: "h-28 sm:h-40 md:h-48",
  };

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center justify-center group select-none transition-transform duration-200 hover:opacity-95 active:scale-[0.98]",
        className
      )}
      aria-label="Legacy Kits Home"
    >
      <div className={cn("relative flex items-center justify-center aspect-[498/489]", sizeClasses[variant])}>
        <Image
          src="/images/logo.png"
          alt="Legacy Kits"
          width={498}
          height={489}
          priority={priority}
          className="h-full w-auto object-contain transition-transform duration-200 group-hover:scale-105"
        />
      </div>
    </Link>
  );
}
