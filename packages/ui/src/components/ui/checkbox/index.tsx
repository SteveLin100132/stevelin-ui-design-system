import * as React from "react";
import { Check } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const checkboxVariants = cva(
  "border-input text-primary data-[state=checked]:bg-primary data-[state=checked]:border-primary data-[state=unchecked]:bg-card inline-flex size-4 items-center justify-center rounded-[4px] border transition-colors disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      tone: {
        orange:
          "data-[state=checked]:bg-primary data-[state=checked]:border-primary",
        blue: "data-[state=checked]:bg-[color:color-mix(in_srgb,var(--brand-blue)_72%,black)] data-[state=checked]:border-[color:color-mix(in_srgb,var(--brand-blue)_72%,black)]",
      },
    },
    defaultVariants: {
      tone: "orange",
    },
  },
);

export interface CheckboxProps
  extends
    Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "color">,
    VariantProps<typeof checkboxVariants> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      className,
      tone,
      checked,
      defaultChecked = false,
      onCheckedChange,
      ...props
    },
    ref,
  ) => {
    const [internalChecked, setInternalChecked] =
      React.useState(defaultChecked);
    const isControlled = checked !== undefined;
    const isChecked = isControlled ? checked : internalChecked;

    return (
      <span className="relative inline-flex">
        <input
          ref={ref}
          type="checkbox"
          checked={isChecked}
          data-state={isChecked ? "checked" : "unchecked"}
          className={cn(
            checkboxVariants({ tone }),
            "appearance-none",
            className,
          )}
          data-slot="checkbox"
          onChange={(event) => {
            if (event.defaultPrevented) return;
            const next = !isChecked;
            if (!isControlled) setInternalChecked(next);
            onCheckedChange?.(next);
          }}
          {...props}
        />
        {isChecked ? (
          <Check className="pointer-events-none absolute top-1/2 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 text-white" />
        ) : null}
      </span>
    );
  },
);

Checkbox.displayName = "Checkbox";

export { checkboxVariants };
