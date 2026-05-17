import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

interface RadioGroupContextValue {
  name?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  tone: "orange" | "blue";
}

const RadioGroupContext = React.createContext<RadioGroupContextValue>({
  tone: "orange",
});

const radioItemVariants = cva(
  "border-input data-[state=checked]:border-primary relative inline-flex size-4 rounded-full border bg-card transition-colors",
  {
    variants: {
      tone: {
        orange:
          "data-[state=checked]:border-primary data-[state=checked]:after:bg-primary",
        blue: "data-[state=checked]:border-[color:color-mix(in_srgb,var(--brand-blue)_72%,black)] data-[state=checked]:after:bg-[color:color-mix(in_srgb,var(--brand-blue)_72%,black)]",
      },
    },
    defaultVariants: {
      tone: "orange",
    },
  },
);

export interface RadioGroupProps
  extends
    Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "color">,
    VariantProps<typeof radioItemVariants> {
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export function RadioGroup({
  className,
  name,
  value,
  defaultValue,
  onValueChange,
  tone = "orange",
  children,
  ...props
}: Readonly<RadioGroupProps>) {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const selectedValue = value ?? internalValue;
  const resolvedTone = tone ?? "orange";
  const contextValue = React.useMemo(
    () => ({
      name,
      value: selectedValue,
      tone: resolvedTone,
      onValueChange: (next: string) => {
        if (value === undefined) setInternalValue(next);
        onValueChange?.(next);
      },
    }),
    [name, onValueChange, resolvedTone, selectedValue, value],
  );

  return (
    <RadioGroupContext.Provider value={contextValue}>
      <div
        className={cn("grid gap-2", className)}
        data-slot="radio-group"
        {...props}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

export interface RadioGroupItemProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "value"
> {
  value: string;
}

export const RadioGroupItem = React.forwardRef<
  HTMLButtonElement,
  RadioGroupItemProps
>(({ className, value, ...props }, ref) => {
  const context = React.useContext(RadioGroupContext);
  const checked = context.value === value;

  return (
    <button
      ref={ref}
      role="radio"
      type="button"
      aria-checked={checked}
      aria-label={props["aria-label"] ?? value}
      data-state={checked ? "checked" : "unchecked"}
      data-slot="radio-group-item"
      className={cn(
        radioItemVariants({ tone: context.tone }),
        "after:absolute after:top-1/2 after:left-1/2 after:size-2 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:transition-opacity after:content-['']",
        checked ? "after:opacity-100" : "after:opacity-0",
        className,
      )}
      onClick={(event) => {
        props.onClick?.(event);
        if (!event.defaultPrevented) context.onValueChange?.(value);
      }}
      {...props}
    />
  );
});

RadioGroupItem.displayName = "RadioGroupItem";

export { radioItemVariants };
