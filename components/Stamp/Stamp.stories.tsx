import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Stamp } from "./Stamp";

const meta = {
  title: "Components/Stamp",
  component: Stamp,
  args: { children: "Open to projects and roles" },
  argTypes: { children: { control: "text" } },
} satisfies Meta<typeof Stamp>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
