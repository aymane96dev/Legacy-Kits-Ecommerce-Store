import React from "react";
import { cn } from "@/lib/utils";

export type LanguageCode = "en" | "fr" | "ar";

interface FlagIconProps {
  country: LanguageCode;
  className?: string;
}

export function FlagIcon({ country, className }: FlagIconProps) {
  if (country === "en") {
    // England (St. George's Cross)
    return (
      <svg
        viewBox="0 0 24 16"
        className={cn("w-5 h-3.5 rounded-[2px] border border-charcoal/20 shrink-0", className)}
        aria-hidden="true"
      >
        <rect width="24" height="16" fill="#FFFFFF" />
        <rect x="10" width="4" height="16" fill="#CE1124" />
        <rect y="6" width="24" height="4" fill="#CE1124" />
      </svg>
    );
  }

  if (country === "fr") {
    // France Tricolor
    return (
      <svg
        viewBox="0 0 24 16"
        className={cn("w-5 h-3.5 rounded-[2px] border border-charcoal/20 shrink-0", className)}
        aria-hidden="true"
      >
        <rect width="8" height="16" fill="#002395" />
        <rect x="8" width="8" height="16" fill="#FFFFFF" />
        <rect x="16" width="8" height="16" fill="#ED2939" />
      </svg>
    );
  }

  // Saudi Arabia
  return (
    <svg
      viewBox="0 0 24 16"
      className={cn("w-5 h-3.5 rounded-[2px] border border-charcoal/20 shrink-0", className)}
      aria-hidden="true"
    >
      <rect width="24" height="16" fill="#006C35" />
      {/* Stylized calligraphy bar */}
      <path
        d="M6 5.5h12M7.5 7.5h9M9 4.2v1.3M12 4v1.5M15 4.2v1.3"
        stroke="#FFFFFF"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Stylized sword */}
      <path
        d="M6.5 11.2h10.5l1.2-0.7M8 10.5v1.4"
        stroke="#FFFFFF"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
