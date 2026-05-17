import { render, screen } from "@testing-library/react";

import {
  SidebarNavigation,
  SidebarNavigationItem,
} from "@/components/ui/sidebar-navigation";

describe("SidebarNavigation", () => {
  it("renders item content", () => {
    render(
      <SidebarNavigation>
        <SidebarNavigationItem>Dashboard</SidebarNavigationItem>
      </SidebarNavigation>,
    );

    expect(
      screen.getByRole("button", { name: "Dashboard" }),
    ).toBeInTheDocument();
  });

  it("supports active state with badge", () => {
    render(
      <SidebarNavigationItem active badge="3">
        Inbox
      </SidebarNavigationItem>,
    );

    expect(screen.getByRole("button", { name: "Inbox 3" })).toHaveAttribute(
      "data-state",
      "active",
    );
  });
});
