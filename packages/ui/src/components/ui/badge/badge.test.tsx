import { render, screen } from "@testing-library/react";

import { Badge } from "@/components/ui/badge";

describe("Badge", () => {
  it("renders content", () => {
    render(<Badge>Beta</Badge>);

    expect(screen.getByText("Beta")).toBeInTheDocument();
  });

  it("applies destructive styling", () => {
    render(<Badge variant="destructive">Deprecated</Badge>);

    expect(screen.getByText("Deprecated")).toHaveClass("bg-[var(--danger-bg)]");
  });
});
