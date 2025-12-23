import type { Preview } from '@storybook/vue3-vite';
import { setup } from '@storybook/vue3-vite';
import { vaporInteropPlugin } from 'vue';
import 'virtual:uno.css';
import '@unocss/reset/tailwind.css';

setup((app) => {
  // Enable Vapor mode interop for rendering Vapor components in VDOM context
  app.use(vaporInteropPlugin);
});

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      story: {
        inline: true,
      },
    },
  },
};

export default preview;
