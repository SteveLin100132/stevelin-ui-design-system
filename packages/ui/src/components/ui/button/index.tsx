import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-semibold transition-all outline-none focus-visible:ring-4 focus-visible:ring-ring/20 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-[image:var(--gradient-brand)] text-primary-foreground shadow-[var(--shadow-brand)] hover:brightness-105",
        primary:
          "bg-[image:var(--gradient-brand)] text-primary-foreground shadow-[var(--shadow-brand)] hover:brightness-105",
        blue: "bg-[image:var(--gradient-blue)] text-(--brand-blue-foreground) shadow-[0_12px_28px_-16px_rgba(37,99,235,0.8)] hover:brightness-105",
        brandBlue:
          "bg-[image:var(--gradient-blue)] text-(--brand-blue-foreground) shadow-[0_12px_28px_-16px_rgba(37,99,235,0.8)] hover:brightness-105",
        secondary:
          "border border-border bg-card text-foreground hover:bg-muted",
        outline:
          "border border-primary/35 bg-primary/5 text-primary hover:border-primary hover:bg-primary/10",
        outlineOrange:
          "border border-primary/35 bg-primary/5 text-primary hover:border-primary hover:bg-primary/10",
        outlineBlue:
          "border border-[color:color-mix(in_srgb,var(--brand-blue)_35%,white)] bg-[color:color-mix(in_srgb,var(--brand-blue)_8%,white)] text-(--brand-blue) hover:bg-[color:color-mix(in_srgb,var(--brand-blue)_12%,white)]",
        ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
        destructive:
          "border border-[var(--danger-border)] bg-[var(--danger-bg)] text-[#b91c1c] hover:bg-[#fee2e2]",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        xs: "h-7 rounded-[calc(var(--radius)-6px)] px-2.5 text-xs",
        sm: "h-9 px-3",
        lg: "h-11 rounded-md px-6 text-base",
        icon: "size-10",
        "icon-sm": "size-8",
        "icon-lg": "size-11 rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

/**
 * Primary action control for the design system.
 */
export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

/**
 * Renders a shadcn-style button with Trendlink-inspired brand variants.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        data-slot="button"
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export { buttonVariants };
