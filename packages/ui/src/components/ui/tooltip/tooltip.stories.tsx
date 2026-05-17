import type { Meta, StoryObj } from "@storybook/react";

import { Tooltip } from "@/components/ui/tooltip";

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="flex min-h-28 items-center justify-center p-6">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    variant: { control: "select", options: ["dark", "orange", "blue"] },
    tooltipContent: { control: "text" },
    side: { control: "select", options: ["top", "bottom", "left", "right"] },
    sideOffset: { control: "number" },
  },
  args: {
    variant: "dark",
    tooltipContent: "Device A-047 is online",
    side: "top",
    sideOffset: 8,
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  render: (args) => (
    <Tooltip {...args}>
      <button className="border-border bg-card rounded-sm border px-3 py-1.5 text-sm">
        Hover me
      </button>
    </Tooltip>
  ),
};

export const Orange: Story = {
  ...Default,
  args: { variant: "orange", tooltipContent: "+8% over threshold" },
};

export const Blue: Story = {
  ...Default,
  args: { variant: "blue", tooltipContent: "12ms network latency" },
};

export const SideBottom: Story = {
  ...Default,
  args: {
    side: "bottom",
    tooltipContent: "Use the side prop to change tooltip position",
  },
};

export const SideLeft: Story = {
  ...Default,
  args: {
    side: "left",
    tooltipContent: "This tooltip is placed on the left side",
  },
};

export const SideRight: Story = {
  ...Default,
  args: {
    side: "right",
    tooltipContent: "This tooltip is placed on the right side",
  },
};
