import { fireEvent, render, screen } from "@testing-library/react";

import { Switch } from "@/components/ui/switch";

describe("Switch", () => {
  it("renders unchecked by default", () => {
    render(<Switch aria-label="Enable notifications" />);

    expect(
      screen.getByRole("switch", { name: "Enable notifications" }),
    ).toHaveAttribute("aria-checked", "false");
  });

  it("toggles and calls onCheckedChange", () => {
    const onCheckedChange = jest.fn();
    render(
      <Switch aria-label="Enable feature" onCheckedChange={onCheckedChange} />,
    );

    const element = screen.getByRole("switch", { name: "Enable feature" });
    fireEvent.click(element);

    expect(element).toHaveAttribute("aria-checked", "true");
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });
});
