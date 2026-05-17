import { render, screen } from "@testing-library/react";

import { Input } from "@/components/ui/input";

describe("Input", () => {
  it("renders a textbox by default", () => {
    render(<Input aria-label="Search" placeholder="Search components" />);

    expect(screen.getByRole("textbox", { name: "Search" })).toHaveAttribute(
      "placeholder",
      "Search components",
    );
  });

  it("supports invalid state", () => {
    render(<Input aria-invalid aria-label="Token" />);

    expect(screen.getByRole("textbox", { name: "Token" })).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });
});
