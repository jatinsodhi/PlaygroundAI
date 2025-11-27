import type { Preview } from "@storybook/react";
import { AIProvider } from "../src/context/AIContext";
import "../src/app/globals.css";
import React from "react";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [
    (Story) => (
      <AIProvider>
      <div className= "p-4 bg-white dark:bg-black min-h-screen" >
      <Story />
      </div>
      </AIProvider>
    ),
  ],
};

export default preview;