import type { Meta, StoryObj } from "@storybook/react";

import { Slider } from "@/components/ui/slider";

const meta = {
  title: "Components/Slider",
  component: Slider,
  tags: ["autodocs"],
  argTypes: {
    tone: { control: "select", options: ["orange", "blue"] },
    defaultValue: { control: { type: "number", min: 0, max: 100, step: 1 } },
    min: { control: "number" },
    max: { control: "number" },
  },
  args: {
    tone: "orange",
    min: 0,
    max: 100,
    defaultValue: 72,
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Blue: Story = {
  args: { tone: "blue", defaultValue: 60 },
};
