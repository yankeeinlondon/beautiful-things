import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'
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
    environment: 'happy-dom',
    setupFiles: ['./tests/setup.ts'],
    include: [
      'src/**/*.{test,spec}.{js,ts}',
      'tests/**/*.{test,spec}.{js,ts}',
    ],
    coverage: {
      enabled: false,
    },
    globals: true,
    watch: false,
    pool: 'forks',
    isolate: false,
    // The addon filters by "storybook:<config-dir>", so we must name the project accordingly
    name: `storybook:${resolve(process.cwd(), '.storybook')}`,
  },
  resolve: {
    preserveSymlinks: true,
  },
})
