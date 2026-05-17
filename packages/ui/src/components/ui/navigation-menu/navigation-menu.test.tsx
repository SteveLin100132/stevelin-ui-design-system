import { render, screen } from "@testing-library/react";

import {
  NavigationMenu,
  NavigationMenuItem,
} from "@/components/ui/navigation-menu";

describe("NavigationMenu", () => {
  it("renders menu items", () => {
    render(
      <NavigationMenu>
        <NavigationMenuItem>Overview</NavigationMenuItem>
      </NavigationMenu>,
    );

    expect(
      screen.getByRole("button", { name: "Overview" }),
    ).toBeInTheDocument();
  });

  it("marks active item via data-state", () => {
    render(<NavigationMenuItem active>Billing</NavigationMenuItem>);

    expect(screen.getByRole("button", { name: "Billing" })).toHaveAttribute(
      "data-state",
      "active",
    );
  });
});
