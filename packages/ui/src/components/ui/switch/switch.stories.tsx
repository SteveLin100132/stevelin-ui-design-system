import type { Meta, StoryObj } from "@storybook/react";

import { Switch } from "@/components/ui/switch";

const meta = {
  title: "Components/Switch",
  component: Switch,
  tags: ["autodocs"],
  argTypes: {
    tone: { control: "select", options: ["orange", "blue"] },
    checked: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: {
    tone: "orange",
    checked: true,
    disabled: false,
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Blue: Story = {
  args: { tone: "blue" },
};

export const Off: Story = {
  args: { checked: false },
};
