import * as React from "react";

import { cn } from "@/lib/utils";

const progressVariants = {
  variants: {
    variant: {
      orange: "orange",
      blue: "blue",
      warning: "warning",
    },
  },
  defaultVariants: {
    variant: "orange",
  },
} as const;

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "orange" | "blue" | "warning";
  value?: number;
}

export function Progress({
  className,
  variant,
  value = 0,
  ...props
}: Readonly<ProgressProps>) {
  const safeValue = Math.min(100, Math.max(0, value));
  const resolvedVariant = variant ?? progressVariants.defaultVariants.variant;
  const trackStyle: React.CSSProperties = {
    backgroundColor: "var(--muted, #e2e8f0)",
  };
  const fillStyle: React.CSSProperties = {
    width: `${safeValue}%`,
  };

  if (resolvedVariant === "orange") {
    fillStyle.backgroundImage =
      "var(--gradient-brand, linear-gradient(135deg, #fb923c 0%, #ea580c 45%, #2563eb 100%))";
  } else if (resolvedVariant === "blue") {
    fillStyle.backgroundImage =
      "var(--gradient-blue, linear-gradient(135deg, #60a5fa 0%, #1d4ed8 100%))";
  } else {
    fillStyle.backgroundColor = "var(--warning, #f59e0b)";
  }

  return (
    <div
      className={cn("h-2 w-full overflow-hidden rounded-full", className)}
      style={trackStyle}
      data-slot="progress"
      aria-label="Progress"
      {...props}
    >
      <div
        className={cn("h-full rounded-full transition-[width]")}
        style={fillStyle}
      />
    </div>
  );
}

export { progressVariants };
