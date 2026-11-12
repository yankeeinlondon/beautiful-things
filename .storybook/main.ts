import '../scripts/register-sfc-ts.cjs'
import type { StorybookConfig } from '@storybook/vue3-vite';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@storybook/addon-themes',
    {
      name: '@storybook/addon-vitest',
      options: {
        configFile: './vitest.storybook.config.ts'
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
  viteFinal: async (config) => mergeConfig(config, {
    build: {
      // Storybook's prebuilt preview runtime (~812 kB) and axe-core (~659 kB)
      // are single modules that cannot be split by the application bundler.
      // Keep this tooling budget local to Storybook; library builds retain
      // Vite's default 500 kB limit.
      chunkSizeWarningLimit: 900,
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'storybook-docs',
                test: /node_modules\/@storybook\/(?:addon-docs|blocks)\//,
                maxSize: 400_000,
              },
              {
                name: 'react',
                test: /node_modules\/(?:react|react-dom|scheduler)\//,
              },
              {
                name: 'storybook-preview',
                test: /node_modules\/storybook\/dist\/preview\//,
              },
            ],
          },
        },
      },
    },
  }),
};

export default config;
