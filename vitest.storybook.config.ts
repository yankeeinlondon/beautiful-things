import { modeConfiguration, renderingMode } from './tooling/rendering-mode.ts'
const mode = renderingMode()
const modeConfig = modeConfiguration(mode)
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'
import { defineConfig } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  ...modeConfig,
  plugins: [
    ...modeConfig.plugins,
    vue(),
    UnoCSS(),
    storybookTest({ configDir: fileURLToPath(new URL('./.storybook', import.meta.url)) }),
  ],
  test: {
    name: `stories-${mode}`,
    browser: {
      enabled: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }],
      headless: true,
    },
    setupFiles: ['./tests/storybook.setup.ts'],
  },
})
