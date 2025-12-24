import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'
import { playwright } from '@vitest/browser-playwright'
import { resolve } from 'node:path'

/**
 * Vitest configuration specifically for Storybook
 *
 * Uses default global mode to remain compatible with Vapor Mode
 * (no Shadow DOM).
 */
export default defineConfig({
  plugins: [
    vue({
      features: {
        customElement: true,
      },
    }),
    UnoCSS(),
  ],
  test: {
    browser: {
      enabled: true,
      // https://vitest.dev/config/browser/playwright
      provider: playwright(),
      instances: [ { browser: 'chromium' }],
    },
    setupFiles: ['./tests/setup.ts'],
    include: [
      'src/**/*.{test,spec}.{js,ts}',
      'tests/**/*.{test,spec}.{js,ts}',
    ],
    coverage: {
      enabled: false,
    },

    name: `storybook:${resolve(process.cwd(), '.storybook')}`,
  },
  resolve: {
    preserveSymlinks: true,
  },
})
