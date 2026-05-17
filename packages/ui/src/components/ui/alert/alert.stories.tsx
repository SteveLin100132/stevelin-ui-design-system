import type { Meta, StoryObj } from "@storybook/react";
import { AlertCircle, CircleCheckBig } from "lucide-react";

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

const meta = {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["orange", "success", "warning", "danger", "info"],
    },
  },
  args: {
    variant: "orange",
  },
  decorators: [
    (Story) => (
      <div className="w-105">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Alert>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Success: Story = {
  render: () => (
    <Alert variant="success">
      <CircleCheckBig />
      <AlertTitle>Package built successfully</AlertTitle>
      <AlertDescription>
        <p>
          The current release includes branded button, badge, input, card, and
          alert components.
        </p>
      </AlertDescription>
    </Alert>
  ),
};

export const Destructive: Story = {
  render: () => (
    <Alert variant="danger">
      <AlertCircle />
      <AlertTitle>Visual regression detected</AlertTitle>
      <AlertDescription>
        <p>
          The destructive state highlights component mismatches before a release
          is published.
        </p>
      </AlertDescription>
      <AlertAction>
        <Button size="sm" variant="outline">
          Review
        </Button>
      </AlertAction>
    </Alert>
  ),
};

export const Orange: Story = {
  render: () => (
    <Alert variant="orange">
      <CircleCheckBig />
      <AlertTitle>System updated</AlertTitle>
      <AlertDescription>
        <p>Firmware v3.2.1 was deployed to all monitored devices.</p>
      </AlertDescription>
    </Alert>
  ),
};

export const Warning: Story = {
  render: () => (
    <Alert variant="warning">
      <AlertCircle />
      <AlertTitle>Energy threshold reached</AlertTitle>
      <AlertDescription>
        <p>The Kaohsiung site exceeded the warning threshold by 8%.</p>
      </AlertDescription>
    </Alert>
  ),
};

export const Info: Story = {
  render: () => (
    <Alert variant="info">
      <CircleCheckBig />
      <AlertTitle>Monthly report ready</AlertTitle>
      <AlertDescription>
        <p>You can now download the latest operations summary report.</p>
      </AlertDescription>
    </Alert>
  ),
};
