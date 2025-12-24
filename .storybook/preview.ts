import type { Preview } from '@storybook/vue3-vite';
import { setup } from '@storybook/vue3-vite';
import { vaporInteropPlugin } from 'vue';
import { withThemeByDataAttribute } from '@storybook/addon-themes';

import 'virtual:uno.css';
import '@unocss/reset/tailwind.css';

setup((app) => {
  app.use(vaporInteropPlugin);
});

const preview: Preview = {
  parameters: {
    // ... controls and docs
  },
  decorators: [
    withThemeByDataAttribute({
      themes: {
        light: 'light',
        dark: 'dark',
      },
      defaultTheme: 'dark',
      attributeName: 'data-theme', // Matches Philosophy #5 & #6
    }),
  ],
};

export default preview;
