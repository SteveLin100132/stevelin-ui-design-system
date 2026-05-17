import type { Meta, StoryObj } from "@storybook/react";

import { Progress } from "@/components/ui/progress";

const meta = {
  title: "Components/Progress",
  component: Progress,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-80 space-y-2">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    variant: { control: "select", options: ["orange", "blue", "warning"] },
    value: { control: { type: "number", min: 0, max: 100, step: 1 } },
  },
  args: {
    variant: "orange",
    value: 88,
  },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Orange: Story = {
  render: (args) => (
    <div className="space-y-2">
      <div className="text-muted-foreground flex items-center justify-between text-xs">
        <span>Orange</span>
        <span>{args.value}%</span>
      </div>
      <Progress {...args} />
    </div>
  ),
};

export const Blue: Story = {
  args: { variant: "blue", value: 76 },
  render: (args) => (
    <div className="space-y-2">
      <div className="text-muted-foreground flex items-center justify-between text-xs">
        <span>Blue</span>
        <span>{args.value}%</span>
      </div>
      <Progress {...args} />
    </div>
  ),
};

export const Warning: Story = {
  args: { variant: "warning", value: 45 },
  render: (args) => (
    <div className="space-y-2">
      <div className="text-muted-foreground flex items-center justify-between text-xs">
        <span>Warning</span>
        <span>{args.value}%</span>
      </div>
      <Progress {...args} />
    </div>
  ),
};
