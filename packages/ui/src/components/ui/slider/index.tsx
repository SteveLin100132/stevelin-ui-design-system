import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const sliderVariants = cva(
  "h-1.5 w-full appearance-none rounded-full outline-none [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-sm",
  {
    variants: {
      tone: {
        orange: "[&::-webkit-slider-thumb]:border-primary",
        blue: "[&::-webkit-slider-thumb]:border-[color:color-mix(in_srgb,var(--brand-blue)_72%,black)]",
      },
    },
    defaultVariants: {
      tone: "orange",
    },
  },
);

export interface SliderProps
  extends
    Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "color">,
    VariantProps<typeof sliderVariants> {}

export const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  (
    { className, tone, min = 0, max = 100, value, defaultValue = 50, ...props },
    ref,
  ) => {
    const current = (value as number | undefined) ?? (defaultValue as number);
    const percent =
      ((current - Number(min)) / (Number(max) - Number(min))) * 100;
    const activeTrack =
      tone === "blue" ? "var(--brand-blue)" : "var(--color-primary)";

    return (
      <input
        ref={ref}
        type="range"
        min={min}
        max={max}
        value={value}
        defaultValue={defaultValue}
        className={cn(sliderVariants({ tone }), className)}
        data-slot="slider"
        style={{
          background: `linear-gradient(to right, ${activeTrack} 0%, ${activeTrack} ${percent}%, var(--color-border) ${percent}%, var(--color-border) 100%)`,
        }}
        {...props}
      />
    );
  },
);

Slider.displayName = "Slider";

export { sliderVariants };
