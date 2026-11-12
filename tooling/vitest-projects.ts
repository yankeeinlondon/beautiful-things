import { playwright } from '@vitest/browser-playwright'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'
import { modeConfiguration, type RenderingMode } from './rendering-mode.ts'

export function componentProject(mode: RenderingMode) {
  const config = modeConfiguration(mode)
  return {
    ...config,
    plugins: [...config.plugins, vue(), UnoCSS()],
    optimizeDeps: { include: ['papaparse'] },
    test: {
      name: `components-${mode}`,
      include: ['src/components/**/*.spec.ts'],
      browser: {
        enabled: true,
        provider: playwright(),
        instances: [{ browser: 'chromium' as const }],
        headless: true,
      },
    },
  }
}
