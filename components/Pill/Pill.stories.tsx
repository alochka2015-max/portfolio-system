import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Pill } from "./Pill";

const meta = {
  title: "Components/Pill",
  component: Pill,
  args: { children: "UX/UI Designer" },
  argTypes: { children: { control: "text" } },
} satisfies Meta<typeof Pill>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
