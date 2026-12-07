import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Sheet } from "./Sheet";

const meta = {
  title: "Components/Sheet",
  component: Sheet,
  args: { children: "Content on the sheet" },
  argTypes: { children: { control: "text" } },
} satisfies Meta<typeof Sheet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
