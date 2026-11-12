import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'
import { modeConfiguration, renderingMode } from './tooling/rendering-mode.ts'

export default defineConfig(() => {
  const config = modeConfiguration(renderingMode())
  return { ...config, plugins: [...config.plugins, vue(), UnoCSS()] }
})
