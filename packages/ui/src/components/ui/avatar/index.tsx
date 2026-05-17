import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const avatarVariants = cva(
  "inline-flex items-center justify-center font-semibold select-none",
  {
    variants: {
      size: {
        xl: "size-13 text-lg",
        lg: "size-10 text-sm",
        md: "size-8 text-xs",
        sm: "size-6 text-[10px]",
      },
      tone: {
        orange: "bg-primary/15 text-primary",
        blue: "bg-secondary text-(--brand-blue)",
        green:
          "bg-[color:color-mix(in_srgb,var(--color-success)_14%,white)] text-[color:color-mix(in_srgb,var(--color-success)_78%,black)]",
        neutral: "bg-muted text-muted-foreground",
      },
      shape: {
        rounded: "rounded-md",
        round: "rounded-full",
      },
    },
    defaultVariants: {
      size: "md",
      tone: "orange",
      shape: "rounded",
    },
  },
);

export interface AvatarProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof avatarVariants> {}

export function Avatar({
  className,
  size,
  tone,
  shape,
  ...props
}: AvatarProps) {
  return (
    <div
      className={cn(avatarVariants({ size, tone, shape }), className)}
      data-slot="avatar"
      {...props}
    />
  );
}

export { avatarVariants };
