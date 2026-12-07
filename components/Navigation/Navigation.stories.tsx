import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const items = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  argTypes: {
    currentHref: { control: "select", options: items.map((item) => item.href) },
    variant: { control: "select", options: ["bar", "tabs"] },
    menuLabel: { control: "text" },
    ariaLabel: { control: "text" },
    items: { control: false },
  },
  args: {
    items,
    currentHref: "/projects",
    variant: "bar",
    menuLabel: "Menu",
    ariaLabel: "Main",
  },
  decorators: [
    (Story) => (
      <div className="flex flex-col gap-6">
        <Story />
        <div className="text-body">
          Page content under the navigation. On a narrow screen the open menu covers this text.
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
