import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "../../assets/work-mathur-gastrobar.png";
import { WorkCard } from "./WorkCard";

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  argTypes: {
    kind: { control: "select", options: ["Website", "Mobile app"] },
    badge: { control: "select", options: ["Study project", "Concept"] },
    title: { control: "text" },
    text: { control: "text" },
    href: { control: "text" },
    linkLabel: { control: "text" },
    image: { control: false },
  },
  args: {
    image: cover,
    imageAlt: "Mathur Gastrobar website",
    kind: "Website",
    badge: "Study project",
    title: "MATHUR GASTROBAR",
    text: "A gastrobar website with expressive visual storytelling: typography, page composition and a strong visual hierarchy.",
    href: "#",
    linkLabel: "View case →",
  },
  decorators: [
    (Story) => (
      <div className="grid grid-cols-1 md:grid-cols-3">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
