import type { Meta, StoryObj } from "@storybook/react";

import {
  NavigationMenu,
  NavigationMenuItem,
} from "@/components/ui/navigation-menu";

type NavigationMenuDemoProps = {
  activeIndex: number;
};

function NavigationMenuDemo({ activeIndex }: NavigationMenuDemoProps) {
  return (
    <NavigationMenu>
      <NavigationMenuItem active={activeIndex === 0}>儀表板</NavigationMenuItem>
      <NavigationMenuItem active={activeIndex === 1}>分析</NavigationMenuItem>
      <NavigationMenuItem active={activeIndex === 2}>報告</NavigationMenuItem>
      <NavigationMenuItem active={activeIndex === 3}>設定</NavigationMenuItem>
    </NavigationMenu>
  );
}

const meta = {
  title: "Components/Navigation Menu",
  component: NavigationMenuDemo,
  tags: ["autodocs"],
  argTypes: {
    activeIndex: {
      control: { type: "number", min: 0, max: 3, step: 1 },
    },
  },
  args: {
    activeIndex: 0,
  },
} satisfies Meta<typeof NavigationMenuDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
