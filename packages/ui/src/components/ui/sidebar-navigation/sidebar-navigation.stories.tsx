import type { Meta, StoryObj } from "@storybook/react";

import {
  SidebarNavigation,
  SidebarNavigationItem,
} from "@/components/ui/sidebar-navigation";

type SidebarNavigationDemoProps = {
  activeIndex: number;
};

function SidebarNavigationDemo({ activeIndex }: SidebarNavigationDemoProps) {
  return (
    <SidebarNavigation>
      <SidebarNavigationItem active={activeIndex === 0} badge="Live">
        儀表板
      </SidebarNavigationItem>
      <SidebarNavigationItem active={activeIndex === 1}>
        能源管理
      </SidebarNavigationItem>
      <SidebarNavigationItem active={activeIndex === 2}>
        設備監控
      </SidebarNavigationItem>
      <SidebarNavigationItem active={activeIndex === 3}>
        趨勢分析
      </SidebarNavigationItem>
      <SidebarNavigationItem active={activeIndex === 4}>
        報表中心
      </SidebarNavigationItem>
    </SidebarNavigation>
  );
}

const meta = {
  title: "Components/Sidebar Navigation",
  component: SidebarNavigationDemo,
  tags: ["autodocs"],
  argTypes: {
    activeIndex: {
      control: { type: "number", min: 0, max: 4, step: 1 },
    },
  },
  args: {
    activeIndex: 0,
  },
} satisfies Meta<typeof SidebarNavigationDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
