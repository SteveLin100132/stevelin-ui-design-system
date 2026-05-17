import { render, screen } from "@testing-library/react";

import { Progress } from "@/components/ui/progress";

describe("Progress", () => {
  it("renders with clamped width based on value", () => {
    render(<Progress value={120} />);

    const track = screen.getByLabelText("Progress");
    const fill = track.firstElementChild;

    expect(fill).toHaveStyle({ width: "100%" });
  });

  it("supports warning variant styles", () => {
    render(<Progress value={40} variant="warning" />);

    const track = screen.getByLabelText("Progress");
    const fill = track.firstElementChild;

    expect(fill).toHaveStyle({ width: "40%" });
    expect(fill).toHaveStyle({ backgroundColor: "var(--warning, #f59e0b)" });
  });
});
