import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const switchVariants = cva(
  "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      tone: {
        orange: "data-[state=checked]:bg-primary bg-muted",
        blue: "data-[state=checked]:bg-[color:color-mix(in_srgb,var(--brand-blue)_72%,black)] bg-muted",
      },
    },
    defaultVariants: {
      tone: "orange",
    },
  },
);

export interface SwitchProps
  extends
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange">,
    VariantProps<typeof switchVariants> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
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
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={isChecked}
        data-state={isChecked ? "checked" : "unchecked"}
        className={cn(switchVariants({ tone }), className)}
        data-slot="switch"
        onClick={(event) => {
          props.onClick?.(event);
          if (event.defaultPrevented) return;
          const next = !isChecked;
          if (!isControlled) setInternalChecked(next);
          onCheckedChange?.(next);
        }}
        {...props}
      >
        <span
          className={cn(
            "block size-5 rounded-full bg-white shadow-sm transition-transform",
            isChecked ? "translate-x-5" : "translate-x-0",
          )}
        />
      </button>
    );
  },
);

Switch.displayName = "Switch";

export { switchVariants };
