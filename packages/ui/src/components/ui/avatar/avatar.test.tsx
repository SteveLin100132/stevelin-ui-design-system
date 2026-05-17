import { render, screen } from "@testing-library/react";

import { Avatar } from "@/components/ui/avatar";

describe("Avatar", () => {
  it("renders provided content", () => {
    render(<Avatar>SL</Avatar>);

    expect(screen.getByText("SL")).toBeInTheDocument();
  });

  it("supports variants and custom class names", () => {
    render(
      <Avatar className="custom-avatar" shape="round" size="lg" tone="blue">
        A
      </Avatar>,
    );

    const avatar = screen.getByText("A");
    expect(avatar).toHaveClass("rounded-full");
    expect(avatar).toHaveClass("size-10");
    expect(avatar).toHaveClass("custom-avatar");
  });
});
