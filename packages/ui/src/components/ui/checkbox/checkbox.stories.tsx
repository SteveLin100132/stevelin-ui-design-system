import type { Meta, StoryObj } from "@storybook/react";

import { Checkbox } from "@/components/ui/checkbox";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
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
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Checked: Story = {};

export const Unchecked: Story = {
  args: { checked: false },
};

export const Disabled: Story = {
  args: { disabled: true },
};
