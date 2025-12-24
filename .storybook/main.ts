import type { StorybookConfig } from '@storybook/vue3-vite';
import UnoCSS from 'unocss/vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@storybook/addon-themes',
    {
      name: '@storybook/addon-vitest',
      options: {
        configFile: './vitest.config.ts'
      },
    },
  ],
  framework: {
    name: '@storybook/vue3-vite',
    options: {
      docgen: 'vue-component-meta'
    },
  },
  docs: {
    docsMode: false
  },
  viteFinal: async (config) => {
    config.plugins = config.plugins || [];
    config.plugins.push(UnoCSS());
    return config
  }
};

export default config;
