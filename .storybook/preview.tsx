import type { Preview } from "@storybook/nextjs-vite";
import { bebas, manrope, manropeCyrillic, oswald } from "../app/fonts";
import "../app/globals.css";

const fontClasses = `${bebas.variable} ${oswald.variable} ${manrope.variable} ${manropeCyrillic.variable}`;

// MDX docs pages are not wrapped by story decorators, so the font variables
// and base text styles are put on the page itself.
if (typeof document !== "undefined") {
  document.documentElement.classList.add(...fontClasses.split(" "));
  document.body.classList.add("bg-canvas", "font-sans", "text-body", "text-ink");
}

const preview: Preview = {
  decorators: [
    (Story) => (
      <div className={`${fontClasses} bg-canvas font-sans text-body text-ink`}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
