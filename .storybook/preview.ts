import type { Preview } from '@storybook/vue3';
import 'virtual:uno.css';
import '@unocss/reset/tailwind.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: 'centered',
  },
};

export default preview;
