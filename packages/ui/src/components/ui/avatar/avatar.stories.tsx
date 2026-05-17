import type { Meta, StoryObj } from "@storybook/react";

import { Avatar } from "@/components/ui/avatar";

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "select", options: ["xl", "lg", "md", "sm"] },
    tone: {
      control: "select",
      options: ["orange", "blue", "green", "neutral"],
    },
    shape: { control: "select", options: ["rounded", "round"] },
    children: { control: "text" },
  },
  args: {
    size: "md",
    tone: "orange",
    shape: "rounded",
    children: "SL",
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const RoundBlue: Story = {
  args: { shape: "round", tone: "blue", size: "lg", children: "王O" },
};

export const GroupStack: Story = {
  render: () => (
    <div className="flex -space-x-2">
      <Avatar
        size="md"
        tone="orange"
        shape="round"
        className="ring-background ring-2"
      >
        A
      </Avatar>
      <Avatar
        size="md"
        tone="blue"
        shape="round"
        className="ring-background ring-2"
      >
        B
      </Avatar>
      <Avatar
        size="md"
        tone="green"
        shape="round"
        className="ring-background ring-2"
      >
        C
      </Avatar>
      <Avatar
        size="md"
        tone="neutral"
        shape="round"
        className="ring-background ring-2"
      >
        +6
      </Avatar>
    </div>
  ),
};
