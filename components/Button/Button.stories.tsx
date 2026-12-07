import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary"] },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    children: { control: "text" },
    href: { control: "text" },
    external: { control: "boolean" },
  },
  args: {
    children: "Email me",
    variant: "primary",
    disabled: false,
    href: "",
    external: false,
    disabledReason: "Available when the form is filled in",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
