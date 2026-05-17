import type { Meta, StoryObj } from "@storybook/react";
import { Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Input, Select, Textarea } from "@/components/ui/input";

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    status: {
      control: "select",
      options: ["default", "success", "error"],
    },
    focusColor: {
      control: "select",
      options: ["orange", "blue"],
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[320px] space-y-3">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    status: "default",
    focusColor: "orange",
    placeholder: "Search components...",
  },
};

export const WithIcon: Story = {
  render: (args) => (
    <div className="relative">
      <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
      <Input className="pl-9" {...args} />
    </div>
  ),
  args: {
    placeholder: "Search assets...",
  },
};

export const Success: Story = {
  args: {
    status: "success",
    defaultValue: "Kaohsiung-Plant-A",
  },
};

export const ErrorState: Story = {
  args: {
    status: "error",
    defaultValue: "invalid@@",
  },
};

export const WithLabel: Story = {
  render: (args) => (
    <div className="flex flex-col gap-2">
      <label
        className="text-foreground text-sm font-medium"
        htmlFor="webhook-url"
      >
        Webhook URL <Badge variant="secondary">Beta</Badge>
      </label>
      <Input id="webhook-url" {...args} />
      <p className="text-muted-foreground text-sm">
        Paste the endpoint used by your downstream project.
      </p>
    </div>
  ),
  args: {
    placeholder: "https://api.example.com/hooks/design-system",
  },
};

export const Invalid: Story = {
  args: {
    "aria-invalid": true,
    defaultValue: "invalid value",
  },
  render: (args) => (
    <div className="flex flex-col gap-2">
      <label
        className="text-foreground text-sm font-medium"
        htmlFor="token-name"
      >
        Token name
      </label>
      <Input id="token-name" {...args} />
      <p className="text-destructive text-sm">
        Only lowercase letters, numbers, and dashes are allowed.
      </p>
    </div>
  ),
};

export const SelectField: Story = {
  render: () => (
    <Select status="default" focusColor="orange">
      <option>IoT sensor</option>
      <option>Energy meter</option>
      <option>Air quality</option>
    </Select>
  ),
};

export const TextareaField: Story = {
  render: () => (
    <Textarea placeholder="備註說明..." status="default" focusColor="orange" />
  ),
};
