import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputOTPProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onChange"
> {
  length?: number;
  value?: string;
  defaultValue?: string;
  separatorAt?: number;
  onValueChange?: (value: string) => void;
}

export function InputOTP({
  className,
  length = 6,
  value,
  defaultValue = "",
  separatorAt = 3,
  onValueChange,
  ...props
}: Readonly<InputOTPProps>) {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const slotsRef = React.useRef<Array<HTMLInputElement | null>>([]);
  const actualValue = value ?? internalValue;
  const slotIds = React.useMemo(
    () => Array.from({ length }, (_, idx) => `otp-slot-${idx + 1}`),
    [length],
  );

  const chars = React.useMemo(() => {
    const arr = Array.from({ length }, (_, index) => actualValue[index] ?? "");
    return arr;
  }, [actualValue, length]);

  return (
    <div
      className={cn("flex items-center gap-2", className)}
      data-slot="input-otp"
      {...props}
    >
      {slotIds.map((slotId, index) => {
        const char = chars[index];

        return (
          <React.Fragment key={slotId}>
            <input
              ref={(el) => {
                slotsRef.current[index] = el;
              }}
              aria-label={`OTP digit ${index + 1}`}
              inputMode="numeric"
              maxLength={1}
              value={char}
              onChange={(event) => {
                const nextChar = event.target.value
                  .replace(/\D/g, "")
                  .slice(-1);
                const nextChars = [...chars];
                nextChars[index] = nextChar;
                const nextValue = nextChars.join("");

                if (value === undefined) setInternalValue(nextValue);
                onValueChange?.(nextValue);

                if (nextChar && index < length - 1) {
                  slotsRef.current[index + 1]?.focus();
                }
              }}
              onKeyDown={(event) => {
                if (event.key === "Backspace" && !chars[index] && index > 0) {
                  slotsRef.current[index - 1]?.focus();
                }
              }}
              className={cn(
                "border-input bg-card text-foreground focus-visible:border-primary focus-visible:ring-ring/15 size-11 rounded-md border text-center text-lg font-semibold transition-[border-color,box-shadow] outline-none focus-visible:ring-4",
                char
                  ? "border-primary bg-primary/5"
                  : "placeholder:text-muted-foreground/80",
              )}
              placeholder="·"
            />
            {index + 1 === separatorAt ? (
              <span className="text-muted-foreground px-1 text-lg">-</span>
            ) : null}
          </React.Fragment>
        );
      })}
    </div>
  );
}
