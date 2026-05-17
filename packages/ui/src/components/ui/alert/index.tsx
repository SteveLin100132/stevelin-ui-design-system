import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const alertVariants = cva(
  "relative grid gap-2 rounded-lg border px-4 py-4 text-sm shadow-[var(--shadow-soft)] [&>svg]:absolute [&>svg]:top-4 [&>svg]:left-4 [&>svg]:size-5 [&>svg]:text-current [&:has(>svg)]:pl-12",
  {
    variants: {
      variant: {
        default: "border-primary/15 bg-primary/5 text-foreground",
        orange:
          "border-[#fed7aa] bg-[#fff7ed] text-[#c2410c] [&_[data-slot=alert-description]]:text-[#f97316]",
        success:
          "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-foreground)] [&_[data-slot=alert-description]]:text-[var(--success)]",
        warning:
          "border-[var(--warning-border)] bg-[var(--warning-bg)] text-[var(--warning-foreground)] [&_[data-slot=alert-description]]:text-[#d97706]",
        danger:
          "border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-foreground)] [&_[data-slot=alert-description]]:text-[var(--danger)]",
        info: "border-[var(--info-border)] bg-[var(--info-bg)] text-[var(--info-foreground)] [&_[data-slot=alert-description]]:text-[var(--info)]",
        destructive:
          "border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-foreground)] [&_[data-slot=alert-description]]:text-[var(--danger)]",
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
