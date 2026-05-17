import type { Meta, StoryObj } from "@storybook/react";

import { InputOTP } from "@/components/ui/input-otp";

const meta = {
  title: "Components/Input OTP",
  component: InputOTP,
  tags: ["autodocs"],
  argTypes: {
    length: { control: { type: "number", min: 4, max: 8, step: 1 } },
    separatorAt: { control: { type: "number", min: 2, max: 6, step: 1 } },
    defaultValue: { control: "text" },
  },
  args: {
    length: 6,
    separatorAt: 3,
    defaultValue: "427",
  },
} satisfies Meta<typeof InputOTP>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = {
  args: { defaultValue: "" },
};

export const Filled: Story = {
  args: { defaultValue: "427159" },
};
