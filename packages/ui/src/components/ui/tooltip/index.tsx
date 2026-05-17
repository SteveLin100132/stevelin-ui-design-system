import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const tooltipVariants = cva(
  "pointer-events-none absolute z-50 w-max whitespace-nowrap rounded-sm px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.14)] transition-opacity group-hover:opacity-100 group-focus-within:opacity-100",
  {
    variants: {
      variant: {
        dark: "bg-[var(--color-neutral-900)]",
        orange: "bg-primary",
        blue: "bg-[color:color-mix(in_srgb,var(--brand-blue)_76%,black)]",
      },
      side: {
        top: "left-1/2 top-0 -translate-x-1/2 -translate-y-[calc(100%+var(--tooltip-offset))]",
        right:
          "right-0 top-1/2 translate-x-[calc(100%+var(--tooltip-offset))] -translate-y-1/2",
        bottom:
          "left-1/2 bottom-0 -translate-x-1/2 translate-y-[calc(100%+var(--tooltip-offset))]",
        left: "left-0 top-1/2 -translate-x-[calc(100%+var(--tooltip-offset))] -translate-y-1/2",
      },
    },
    defaultVariants: {
      variant: "dark",
      side: "top",
    },
  },
);

const tooltipArrowVariants = cva(
  "pointer-events-none absolute size-2 rotate-45",
  {
    variants: {
      variant: {
        dark: "bg-[var(--color-neutral-900)]",
        orange: "bg-primary",
        blue: "bg-[color:color-mix(in_srgb,var(--brand-blue)_76%,black)]",
      },
      side: {
        top: "left-1/2 top-full -translate-x-1/2 -translate-y-1/2",
        right: "right-full top-1/2 translate-x-1/2 -translate-y-1/2",
        bottom: "left-1/2 bottom-full -translate-x-1/2 translate-y-1/2",
        left: "left-full top-1/2 -translate-x-1/2 -translate-y-1/2",
      },
    },
    defaultVariants: {
      variant: "dark",
      side: "top",
    },
  },
);

export interface TooltipProps
  extends
    Omit<React.HTMLAttributes<HTMLDivElement>, "content">,
    VariantProps<typeof tooltipVariants> {
  tooltipContent: React.ReactNode;
  children?: React.ReactNode;
  sideOffset?: number;
}

export function Tooltip({
  className,
  variant,
  side,
  sideOffset = 8,
  tooltipContent,
  children,
  ...props
}: Readonly<TooltipProps>) {
  return (
    <div
      className={cn("group relative inline-flex", className)}
      data-slot="tooltip"
      {...props}
    >
      {children}
      <div
        className={cn(tooltipVariants({ variant, side }))}
        style={{ "--tooltip-offset": `${sideOffset}px` }}
        role="tooltip"
      >
        {tooltipContent}
        <span className={cn(tooltipArrowVariants({ variant, side }))} />
      </div>
    </div>
  );
}

export { tooltipArrowVariants, tooltipVariants };
