import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider uppercase transition-colors select-none",
  {
    variants: {
      variant: {
        default:
          "bg-charcoal text-cream border border-charcoal",
        primary:
          "bg-primary-red text-cream border border-primary-red",
        gold:
          "bg-[#F0E6D2] text-[#6E5528] border border-vintage-gold/60",
        outline:
          "text-charcoal border border-border bg-card/60",
        match:
          "bg-[#1B3624] text-[#E0F2E7] border border-[#2D5A3C]",
        vintage:
          "bg-cream text-charcoal border border-charcoal/30 shadow-xs",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
