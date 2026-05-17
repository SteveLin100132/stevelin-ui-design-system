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

  it("supports destructive variant", () => {
    render(
      <Alert variant="destructive">
        <AlertTitle>Build failed</AlertTitle>
      </Alert>,
    );

    expect(screen.getByRole("alert")).toHaveClass("text-destructive");
  });
});