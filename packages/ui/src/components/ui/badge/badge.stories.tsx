import type { Meta, StoryObj } from "@storybook/react";
import { BadgeCheck, Flame } from "lucide-react";

import { Badge } from "@/components/ui/badge";

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["orange", "blue", "success", "warning", "danger", "neutral"],
    },
  },
  args: {
    variant: "orange",
    children: "Beta",
  },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Blue: Story = {
  args: {
    variant: "blue",
    children: (
      <>
        <BadgeCheck data-icon="inline-start" />
        Verified
      </>
    ),
  },
};

export const Success: Story = {
  args: {
    variant: "success",
    children: "Online",
  },
};

export const Warning: Story = {
  args: {
    variant: "warning",
    children: "Review",
  },
};

export const Danger: Story = {
  args: {
    variant: "danger",
    children: (
      <>
        <Flame data-icon="inline-start" />
        Error
      </>
    ),
  },
};

export const Neutral: Story = {
  args: {
    variant: "neutral",
    children: "Neutral",
  },
};
