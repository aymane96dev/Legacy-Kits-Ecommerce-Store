import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex cursor-pointer rounded-[25%] items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-primary-red text-cream hover:bg-[#960E16] active:translate-y-[1px] shadow-sm uppercase tracking-wider font-semibold",
        charcoal:
          "bg-charcoal text-cream hover:bg-[#2A2A2A] active:translate-y-[1px] shadow-sm uppercase tracking-wider",
        gold:
          "bg-vintage-gold text-charcoal hover:bg-[#A68A54] active:translate-y-[1px] shadow-sm uppercase tracking-wider font-semibold",
        outline:
          "border-2 border-charcoal text-charcoal bg-transparent hover:bg-charcoal hover:text-cream uppercase tracking-wider",
        "gold-outline":
          "border border-vintage-gold text-vintage-gold bg-transparent hover:bg-vintage-gold/15 uppercase tracking-wider",
        ghost:
          "text-charcoal hover:bg-charcoal/10 uppercase tracking-wider",
        link:
          "text-primary-red underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 py-2 text-xs md:text-sm",
        sm: "h-8 px-3 text-[11px]",
        lg: "h-13 px-8 text-sm md:text-base font-semibold",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
