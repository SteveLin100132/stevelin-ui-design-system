import type { Meta, StoryObj } from "@storybook/react";
import { ArrowRight, Rocket } from "lucide-react";
import { expect, userEvent, within } from "@storybook/test";

import { Button } from "@/components/ui/button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "primary",
        "blue",
        "secondary",
        "ghost",
        "outlineOrange",
        "outlineBlue",
        "destructive",
      ],
    },
    size: {
      control: "select",
      options: ["xs", "sm", "default", "lg", "icon", "icon-sm", "icon-lg"],
    },
    disabled: { control: "boolean" },
  },
  args: {
    variant: "primary",
    size: "default",
    disabled: false,
    children: "Create release",
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "Create release" });

    await userEvent.click(button);
    await expect(button).toBeInTheDocument();
  },
};

export const Blue: Story = {
  args: {
    variant: "blue",
    children: "Open dashboard",
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
    children: "Preview layout",
  },
};

export const OutlineOrange: Story = {
  args: {
    variant: "outlineOrange",
    children: "Edit settings",
  },
};

export const OutlineBlue: Story = {
  args: {
    variant: "outlineBlue",
    children: "Preview details",
  },
};

export const Destructive: Story = {
  args: {
    variant: "destructive",
    children: "Delete",
  },
};

export const BrandBlueWithIcon: Story = {
  args: {
    variant: "blue",
    children: (
      <>
        <Rocket data-icon="inline-start" />
        Open dashboard
      </>
    ),
  },
};

export const IconButton: Story = {
  args: {
    size: "icon",
    variant: "secondary",
    children: <ArrowRight data-icon="inline-end" />,
  },
};

export const Ghost: Story = {
  args: {
    variant: "ghost",
    children: (
      <>
        Continue
        <ArrowRight data-icon="inline-end" />
      </>
    ),
  },
};
