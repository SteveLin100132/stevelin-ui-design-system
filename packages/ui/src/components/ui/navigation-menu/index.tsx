import * as React from "react";

import { cn } from "@/lib/utils";

export interface NavigationMenuProps extends React.HTMLAttributes<HTMLDivElement> {}

export function NavigationMenu({ className, ...props }: NavigationMenuProps) {
  return (
    <div
      className={cn(
        "border-border bg-card inline-flex items-center gap-1 rounded-md border p-1",
        className,
      )}
      data-slot="navigation-menu"
      {...props}
    />
  );
}

export interface NavigationMenuItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export function NavigationMenuItem({
  className,
  active = false,
  ...props
}: NavigationMenuItemProps) {
  return (
    <button
      type="button"
      className={cn(
        "rounded-sm px-3 py-1.5 text-sm font-medium transition-colors",
        active
          ? "bg-primary/10 text-primary"
          : "text-muted-foreground hover:bg-muted",
        className,
      )}
      data-slot="navigation-menu-item"
      data-state={active ? "active" : "inactive"}
      {...props}
    />
  );
}
