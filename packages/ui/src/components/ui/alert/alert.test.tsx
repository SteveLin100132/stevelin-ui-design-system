import { render, screen } from "@testing-library/react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

describe("Alert", () => {
  it("renders title and description", () => {
    render(
      <Alert>
        <AlertTitle>Package built successfully</AlertTitle>
        <AlertDescription>
          <p>The MVP exports reusable branded components.</p>
        </AlertDescription>
      </Alert>,
    );

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("Package built successfully")).toBeInTheDocument();
  });

  it("supports success semantic variant", () => {
    render(
      <Alert variant="success">
        <AlertTitle>All systems healthy</AlertTitle>
      </Alert>,
    );

    expect(screen.getByRole("alert")).toHaveClass("bg-[var(--success-bg)]");
    expect(screen.getByRole("alert")).toHaveClass(
      "border-[var(--success-border)]",
    );
  });

  it("supports destructive alias with danger colors", () => {
    render(
      <Alert variant="destructive">
        <AlertTitle>Build failed</AlertTitle>
      </Alert>,
    );

    expect(screen.getByRole("alert")).toHaveClass("bg-[var(--danger-bg)]");
    expect(screen.getByRole("alert")).toHaveClass(
      "border-[var(--danger-border)]",
    );
  });
});
