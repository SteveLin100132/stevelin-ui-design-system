import { render, screen } from "@testing-library/react";

import { Button } from "@/components/ui/button";

describe("Button", () => {
  it("renders with the provided label", () => {
    render(<Button>Create release</Button>);

    expect(
      screen.getByRole("button", { name: "Create release" }),
    ).toBeInTheDocument();
  });

  it("supports alternate variants", () => {
    render(<Button variant="brandBlue">Open dashboard</Button>);

    expect(screen.getByRole("button", { name: "Open dashboard" })).toHaveClass(
      "bg-[image:var(--gradient-blue)]",
    );
  });
});
