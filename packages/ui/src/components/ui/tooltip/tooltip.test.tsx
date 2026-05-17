import { render, screen } from "@testing-library/react";

import { Tooltip } from "@/components/ui/tooltip";

describe("Tooltip", () => {
  it("renders trigger content and tooltip content", () => {
    render(<Tooltip tooltipContent="Copied">Copy token</Tooltip>);

    expect(screen.getByText("Copy token")).toBeInTheDocument();
    expect(screen.getByRole("tooltip")).toHaveTextContent("Copied");
  });

  it("supports variant and side props", () => {
    render(
      <Tooltip tooltipContent="Info" variant="orange" side="right">
        Hover target
      </Tooltip>,
    );

    const tooltip = screen.getByRole("tooltip");
    expect(tooltip).toHaveClass("bg-primary");
    expect(tooltip).toHaveClass(
      "translate-x-[calc(100%+var(--tooltip-offset))]",
    );
  });
});
