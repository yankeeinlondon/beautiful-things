import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'
import { renderingMode, modeConfiguration } from './rendering-mode.ts'

export default defineConfig(({ mode }) => {
  const preset = mode === 'preset'
  const target = preset ? 'preset' : renderingMode(mode)
  const config = modeConfiguration(preset ? 'vapor' : renderingMode(mode))
  return {
    ...config,
    plugins: [...config.plugins, vue({ features: { componentIdGenerator: 'filepath' } })],
    build: {
      outDir: `dist/${target}`,
      emptyOutDir: true,
      sourcemap: true,
      lib: {
        entry: fileURLToPath(new URL(preset ? '../src/preset/index.ts' : '../src/index.ts', import.meta.url)),
        formats: ['es'],
        fileName: 'index',
        cssFileName: 'styles',
      },
      rolldownOptions: {
        external: id => /^(vue(?:\/|$)|@vue\/|papaparse$|unocss$)/.test(id),
      },
    },
  }
})
