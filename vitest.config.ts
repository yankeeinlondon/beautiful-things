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
    // Coverage configuration
    globals: true,
    watch: false,
    pool: 'forks',
    isolate: false,
  },
  resolve: {
    alias: {
      'vue': '/Volumes/coding/personal/beautiful-things.worktrees/feature/table-claude/node_modules/.pnpm/vue@3.6.0-alpha.7_typescript@5.9.3/node_modules/vue/dist/vue.runtime.esm-bundler.js',
      '@vue/shared': '/Volumes/coding/personal/beautiful-things.worktrees/feature/table-claude/node_modules/.pnpm/@vue+shared@3.6.0-alpha.7/node_modules/@vue/shared/dist/shared.esm-bundler.js',
      '@vue/runtime-dom': '/Volumes/coding/personal/beautiful-things.worktrees/feature/table-claude/node_modules/.pnpm/@vue+runtime-dom@3.6.0-alpha.7/node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js',
      '@vue/runtime-core': '/Volumes/coding/personal/beautiful-things.worktrees/feature/table-claude/node_modules/.pnpm/@vue+runtime-core@3.6.0-alpha.7/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js',
      '@vue/runtime-vapor': '/Volumes/coding/personal/beautiful-things.worktrees/feature/table-claude/node_modules/.pnpm/@vue+runtime-vapor@3.6.0-alpha.7_@vue+runtime-dom@3.6.0-alpha.7/node_modules/@vue/runtime-vapor/dist/runtime-vapor.esm-bundler.js',
      '@vue/compiler-dom': '/Volumes/coding/personal/beautiful-things.worktrees/feature/table-claude/node_modules/.pnpm/@vue+compiler-dom@3.6.0-alpha.7/node_modules/@vue/compiler-dom/dist/compiler-dom.esm-bundler.js',
      '@vue/compiler-core': '/Volumes/coding/personal/beautiful-things.worktrees/feature/table-claude/node_modules/.pnpm/@vue+compiler-core@3.6.0-alpha.7/node_modules/@vue/compiler-core/dist/compiler-core.esm-bundler.js',
      '@vue/server-renderer': '/Volumes/coding/personal/beautiful-things.worktrees/feature/table-claude/node_modules/.pnpm/@vue+server-renderer@3.6.0-alpha.7_vue@3.6.0-alpha.7_typescript@5.9.3_/node_modules/@vue/server-renderer/dist/server-renderer.esm-bundler.js',
    },
  },
})