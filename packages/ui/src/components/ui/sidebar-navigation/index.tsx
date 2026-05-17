import * as React from "react";

import { cn } from "@/lib/utils";

export interface SidebarNavigationProps extends React.HTMLAttributes<HTMLDivElement> {}

export function SidebarNavigation({
  className,
  ...props
}: SidebarNavigationProps) {
  return (
    <aside
      className={cn(
        "border-border flex w-56 flex-col gap-1 rounded-md border bg-[linear-gradient(175deg,var(--color-neutral-900)_0%,var(--color-neutral-800)_55%,var(--brand-blue)_100%)] p-3",
        className,
      )}
      data-slot="sidebar-navigation"
      {...props}
    />
  );
}

export interface SidebarNavigationItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  badge?: string;
}

export function SidebarNavigationItem({
  className,
  active = false,
  badge,
  children,
  ...props
}: SidebarNavigationItemProps) {
  return (
    <button
      type="button"
      className={cn(
        "flex items-center gap-2 rounded-sm border border-transparent px-3 py-2 text-sm font-medium transition-colors",
        active
          ? "border-primary/30 bg-primary/20 text-white"
          : "hover:border-primary/20 hover:bg-primary/10 text-white/70 hover:text-white",
        className,
      )}
      data-slot="sidebar-navigation-item"
      data-state={active ? "active" : "inactive"}
      {...props}
    >
      <span>{children}</span>
      {badge ? (
        <span className="border-primary/30 bg-primary/20 text-primary-foreground ml-auto rounded-full border px-2 py-0.5 text-[10px] font-semibold">
          {badge}
        </span>
      ) : null}
    </button>
  );
}
