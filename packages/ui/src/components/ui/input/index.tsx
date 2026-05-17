import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const inputVariants = cva(
  "border-input bg-card text-foreground placeholder:text-muted-foreground/80 focus-visible:ring-ring/15 flex h-10 w-full rounded-sm border px-3 py-2 text-sm shadow-xs transition-[border-color,box-shadow] outline-none file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      status: {
        default: "border-input",
        success:
          "border-[color:color-mix(in_srgb,var(--color-success)_55%,white)]",
        error: "border-destructive",
      },
      focusColor: {
        orange: "focus-visible:border-primary",
        blue: "focus-visible:border-[color:color-mix(in_srgb,var(--brand-blue)_70%,black)] focus-visible:ring-[color:color-mix(in_srgb,var(--brand-blue)_22%,white)]",
      },
    },
    defaultVariants: {
      status: "default",
      focusColor: "orange",
    },
  },
);

/**
 * Shared text input used across forms and Storybook examples.
 */
export interface InputProps
  extends
    React.InputHTMLAttributes<HTMLInputElement>,
    VariantProps<typeof inputVariants> {}

export interface TextareaProps
  extends
    React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof inputVariants> {}

export interface SelectProps
  extends
    React.SelectHTMLAttributes<HTMLSelectElement>,
    VariantProps<typeof inputVariants> {}

/**
 * Renders a form input with the design system focus and validation states.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", status, focusColor, ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          inputVariants({ status, focusColor }),
          "aria-invalid:border-destructive aria-invalid:ring-destructive/10 aria-invalid:ring-4",
          className,
        )}
        data-slot="input"
        {...props}
      />
    );
  },
);

Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, status, focusColor, rows = 4, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        rows={rows}
        className={cn(
          inputVariants({ status, focusColor }),
          "min-h-20 resize-y py-2.5",
          className,
        )}
        data-slot="textarea"
        {...props}
      />
    );
  },
);

Textarea.displayName = "Textarea";

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, status, focusColor, children, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={cn(
          inputVariants({ status, focusColor }),
          "appearance-none pr-10",
          className,
        )}
        data-slot="select"
        {...props}
      >
        {children}
      </select>
    );
  },
);

Select.displayName = "Select";

export { inputVariants };
