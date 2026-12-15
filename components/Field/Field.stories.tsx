import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Field } from "./Field";

const meta = {
  title: "Components/Field",
  component: Field,
  argTypes: {
    label: { control: "text" },
    hint: { control: "text" },
    error: { control: "text" },
    errorPrefix: { control: "text" },
    multiline: { control: "boolean" },
    rows: { control: { type: "number", min: 2, max: 12 } },
    autoComplete: { control: "text" },
    id: { control: "text" },
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Your name",
    hint: "How should I address you?",
    error: "",
    errorPrefix: "Помилка:",
    multiline: false,
    rows: 5,
    autoComplete: "name",
    placeholder: "Alla",
    disabled: false,
  },
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithError: Story = {
  args: { error: "Enter your name" },
};

export const Message: Story = {
  args: {
    label: "Message",
    hint: "Tell me about your project",
    multiline: true,
    autoComplete: "off",
    placeholder: "",
  },
};
