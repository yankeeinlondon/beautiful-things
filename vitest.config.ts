import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'
import { playwright } from '@vitest/browser-playwright'
import { resolve } from 'node:path'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'

export default defineConfig({
  plugins: [
    vue({ features: { customElement: true } }),
    UnoCSS(),
    storybookTest({ configDir: resolve(process.cwd(), '.storybook') }),
  ],
  test: {
    name: `storybook:${resolve(process.cwd(), '.storybook')}`,
    browser: {
      enabled: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }],
      headless: true,
    },
    // Global setup file for test utilities and configuration
    setupFiles: ['./tests/setup.ts', './tests/storybook.setup.ts'],

    // Include all test files in src/ and tests/ directories
    include: [
      'src/**/*.{test,spec}.{js,ts}',
      'tests/**/*.{test,spec}.{js,ts}',
      'src/**/*.stories.{js,ts}',
    ],

  },

})
