import type { Meta, StoryObj } from "@storybook/react";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const meta = {
  title: "Components/Radio Group",
  component: RadioGroup,
  tags: ["autodocs"],
  argTypes: {
    tone: { control: "select", options: ["orange", "blue"] },
    defaultValue: { control: "text" },
  },
  args: {
    tone: "orange",
    defaultValue: "realtime",
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <RadioGroup {...args} className="gap-3">
      <label className="flex items-center gap-2 text-sm">
        <RadioGroupItem value="realtime" />
        Realtime data
      </label>
      <label className="flex items-center gap-2 text-sm">
        <RadioGroupItem value="history" />
        History data
      </label>
      <label className="flex items-center gap-2 text-sm">
        <RadioGroupItem value="forecast" />
        Forecast
      </label>
    </RadioGroup>
  ),
};
