import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const cardVariants = cva(
  "rounded-lg border border-border bg-card text-card-foreground shadow-[var(--shadow-soft)]",
  {
    variants: {
      variant: {
        default: "",
        shadow:
          "shadow-[0_1px_3px_rgba(0,0,0,0.05),0_8px_24px_rgba(0,0,0,0.08)]",
      },
      size: {
        default: "",
        sm: "text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

/**
 * Root card container variant props.
 */
export interface CardProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

/**
 * Renders a composable card container.
 */
export function Card({
  className,
  size,
  variant,
  ...props
}: Readonly<CardProps>) {
  return (
    <div
      className={cn(cardVariants({ size, variant }), className)}
      data-slot="card"
      {...props}
    />
  );
}

/**
 * Wraps the top section of a card.
 */
export function CardHeader({
  className,
  ...props
}: Readonly<React.HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={cn("flex flex-col gap-1.5 p-6", className)}
      data-slot="card-header"
      {...props}
    />
  );
}

/**
 * Positions actions in the header corner.
 */
export function CardAction({
  className,
  ...props
}: Readonly<React.HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={cn("ml-auto flex items-center gap-2 self-start", className)}
      data-slot="card-action"
      {...props}
    />
  );
}

/**
 * Renders the card title.
 */
export function CardTitle({
  className,
  ...props
}: Readonly<React.HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={cn(
        "text-card-foreground text-lg leading-none font-semibold tracking-tight",
        className,
      )}
      data-slot="card-title"
      {...props}
    />
  );
}

/**
 * Renders the supporting copy below the title.
 */
export function CardDescription({
  className,
  ...props
}: Readonly<React.HTMLAttributes<HTMLParagraphElement>>) {
  return (
    <p
      className={cn("text-muted-foreground text-sm", className)}
      data-slot="card-description"
      {...props}
    />
  );
}

/**
 * Wraps the main card body.
 */
export function CardContent({
  className,
  ...props
}: Readonly<React.HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={cn("px-6 pb-6", className)}
      data-slot="card-content"
      {...props}
    />
  );
}

/**
 * Wraps actions and supporting content at the bottom of a card.
 */
export function CardFooter({
  className,
  ...props
}: Readonly<React.HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={cn("flex items-center gap-3 px-6 pb-6", className)}
      data-slot="card-footer"
      {...props}
    />
  );
}

export { cardVariants };
