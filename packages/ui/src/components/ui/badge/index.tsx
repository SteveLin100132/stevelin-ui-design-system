import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      variant: {
        default: "border-primary/15 bg-primary/10 text-primary",
        orange: "border-primary/15 bg-primary/10 text-primary",
        blue: "border-[color:color-mix(in_srgb,var(--brand-blue)_25%,white)] bg-secondary text-secondary-foreground",
        success:
          "border-[color:color-mix(in_srgb,var(--color-success)_30%,white)] bg-[color:color-mix(in_srgb,var(--color-success)_14%,white)] text-[color:color-mix(in_srgb,var(--color-success)_78%,black)]",
        warning:
          "border-[color:color-mix(in_srgb,var(--color-warning)_30%,white)] bg-[color:color-mix(in_srgb,var(--color-warning)_14%,white)] text-[color:color-mix(in_srgb,var(--color-warning)_78%,black)]",
        danger: "border-destructive/15 bg-destructive/10 text-destructive",
        neutral: "border-border bg-card text-foreground",
        secondary:
          "border-[color:color-mix(in_srgb,var(--brand-blue)_25%,white)] bg-secondary text-secondary-foreground",
        destructive: "border-destructive/15 bg-destructive/10 text-destructive",
        outline: "border-border bg-card text-foreground",
        ghost: "border-transparent bg-muted text-muted-foreground",
        link: "border-transparent px-0 text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

/**
 * Compact status and metadata indicator.
 */
export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  asChild?: boolean;
}

/**
 * Renders a pill-style badge aligned with the system color tokens.
 */
export function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: Readonly<BadgeProps>) {
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      className={cn(badgeVariants({ variant }), className)}
      data-slot="badge"
      {...props}
    />
  );
}

export { badgeVariants };
