import { render, screen } from "@testing-library/react";

import { Slider } from "@/components/ui/slider";

describe("Slider", () => {
  it("renders a range input with default value", () => {
    render(<Slider aria-label="Volume" defaultValue={30} />);

    expect(screen.getByRole("slider", { name: "Volume" })).toHaveValue("30");
  });

  it("applies blue tone active track", () => {
    render(<Slider aria-label="Progress" tone="blue" defaultValue={75} />);

    expect(screen.getByRole("slider", { name: "Progress" })).toHaveStyle(
      "background: linear-gradient(to right, var(--brand-blue) 0%, var(--brand-blue) 75%, var(--color-border) 75%, var(--color-border) 100%)",
    );
  });
});
