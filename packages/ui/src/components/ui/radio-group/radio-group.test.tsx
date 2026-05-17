import { fireEvent, render, screen } from "@testing-library/react";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

describe("RadioGroup", () => {
  it("respects default value", () => {
    render(
      <RadioGroup defaultValue="month">
        <RadioGroupItem value="month" aria-label="Month" />
        <RadioGroupItem value="year" aria-label="Year" />
      </RadioGroup>,
    );

    expect(screen.getByRole("radio", { name: "Month" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByRole("radio", { name: "Year" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
  });

  it("updates selected value and calls onValueChange", () => {
    const onValueChange = jest.fn();
    render(
      <RadioGroup onValueChange={onValueChange}>
        <RadioGroupItem value="free" aria-label="Free" />
        <RadioGroupItem value="pro" aria-label="Pro" />
      </RadioGroup>,
    );

    fireEvent.click(screen.getByRole("radio", { name: "Pro" }));

    expect(screen.getByRole("radio", { name: "Pro" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(onValueChange).toHaveBeenCalledWith("pro");
  });
});
