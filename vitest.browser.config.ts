import './scripts/register-sfc-ts.cjs'
import { defineConfig } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'

export default defineConfig({
  plugins: [vue(), UnoCSS()],
  optimizeDeps: { include: ['papaparse'] },
  test: {
    include: ['vitest-example/**/*.test.ts', 'tests/vapor-mode/**/*.browser.spec.ts'],
    browser: {
      enabled: true,
      provider: playwright(),
      // https://vitest.dev/config/browser/playwright
      instances: [{ browser: 'chromium' }],
      headless: true,
    },
  },
})
