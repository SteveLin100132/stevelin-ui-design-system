import { fireEvent, render, screen } from "@testing-library/react";

import { Checkbox } from "@/components/ui/checkbox";

describe("Checkbox", () => {
  it("toggles checked state when clicked", () => {
    render(<Checkbox aria-label="Accept terms" />);

    const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });
    expect(checkbox).toHaveAttribute("data-state", "unchecked");

    fireEvent.click(checkbox);

    expect(checkbox).toHaveAttribute("data-state", "checked");
  });

  it("calls onCheckedChange with next value", () => {
    const onCheckedChange = jest.fn();
    render(
      <Checkbox
        aria-label="Enable feature"
        onCheckedChange={onCheckedChange}
      />,
    );

    fireEvent.click(screen.getByRole("checkbox", { name: "Enable feature" }));

    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });
});
