import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const alertVariants = cva(
  "relative grid gap-2 rounded-lg border px-4 py-4 text-sm shadow-[var(--shadow-soft)] [&>svg]:absolute [&>svg]:top-4 [&>svg]:left-4 [&>svg]:size-5 [&>svg]:text-current [&:has(>svg)]:pl-12",
  {
    variants: {
      variant: {
        default: "border-primary/15 bg-primary/5 text-foreground",
        orange: "border-primary/20 bg-primary/10 text-primary",
        success:
          "border-[color:color-mix(in_srgb,var(--color-success)_35%,white)] bg-[color:color-mix(in_srgb,var(--color-success)_14%,white)] text-[color:color-mix(in_srgb,var(--color-success)_72%,black)]",
        warning:
          "border-[color:color-mix(in_srgb,var(--color-warning)_35%,white)] bg-[color:color-mix(in_srgb,var(--color-warning)_14%,white)] text-[color:color-mix(in_srgb,var(--color-warning)_72%,black)]",
        danger: "border-destructive/20 bg-destructive/10 text-destructive",
        info: "border-[color:color-mix(in_srgb,var(--brand-blue)_35%,white)] bg-[color:color-mix(in_srgb,var(--brand-blue)_10%,white)] text-[color:color-mix(in_srgb,var(--brand-blue)_76%,black)]",
        destructive: "border-destructive/20 bg-destructive/10 text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

/**
 * Root alert props.
 */
export interface AlertProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {}

/**
 * Renders an inline feedback callout.
 */
export function Alert({ className, variant, ...props }: Readonly<AlertProps>) {
  return (
    <div
      className={cn(alertVariants({ variant }), className)}
      data-slot="alert"
      role="alert"
      {...props}
    />
  );
}

/**
 * Renders the alert heading.
 */
export function AlertTitle({
  className,
  ...props
}: Readonly<React.HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={cn("font-semibold tracking-tight", className)}
      data-slot="alert-title"
      {...props}
    />
  );
}

/**
 * Renders the alert body copy.
 */
export function AlertDescription({
  className,
  ...props
}: Readonly<React.HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={cn(
        "text-muted-foreground text-sm [&_p]:leading-relaxed",
        className,
      )}
      data-slot="alert-description"
      {...props}
    />
  );
}

/**
 * Positions an optional action in the alert.
 */
export function AlertAction({
  className,
  ...props
}: Readonly<React.HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={cn(
        "mt-2 flex justify-start md:absolute md:top-4 md:right-4 md:mt-0",
        className,
      )}
      data-slot="alert-action"
      {...props}
    />
  );
}

export { alertVariants };
