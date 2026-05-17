import type { Meta, StoryObj } from "@storybook/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "shadow"],
    },
    size: {
      control: "select",
      options: ["default", "sm"],
    },
  },
  args: {
    variant: "default",
    size: "default",
  },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  render: (args) => (
    <Card className="w-90" {...args}>
      <CardHeader>
        <div className="flex items-start gap-3">
          <div className="flex flex-col gap-1">
            <CardTitle>Design tokens</CardTitle>
            <CardDescription>
              Centralized values shared across all consuming apps.
            </CardDescription>
          </div>
          <CardAction>
            <Badge>Stable</Badge>
          </CardAction>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-muted-foreground grid gap-3 text-sm">
          <p>
            Color, spacing, type, and interaction states follow the orange-blue
            visual direction in the provided mock.
          </p>
          <p>
            Each tokenized component is exported for reuse in downstream Vite or
            Astro projects.
          </p>
        </div>
      </CardContent>
      <CardFooter>
        <Button size="sm">View package</Button>
        <Button size="sm" variant="ghost">
          Read docs
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const Compact: Story = {
  render: () => (
    <Card className="w-[320px]" size="sm" variant="shadow">
      <CardHeader className="pb-4">
        <CardTitle>Publish ready</CardTitle>
        <CardDescription>
          Storybook, tests, and package exports are wired for the MVP.
        </CardDescription>
      </CardHeader>
      <CardContent className="text-muted-foreground pb-4 text-sm">
        Use this size for dense summary modules.
      </CardContent>
    </Card>
  ),
};

export const Shadow: Story = {
  render: (args) => (
    <Card className="w-[320px]" {...args}>
      <CardHeader>
        <CardTitle>Shadow Card</CardTitle>
        <CardDescription>
          Elevated card style from base checklist.
        </CardDescription>
      </CardHeader>
      <CardContent className="text-muted-foreground text-sm">
        Use this variant for KPI and highlighted summaries.
      </CardContent>
    </Card>
  ),
  args: {
    variant: "shadow",
  },
};
