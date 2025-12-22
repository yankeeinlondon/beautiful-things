import { defineConfig, presetUno, presetAttributify, presetIcons } from 'unocss'
import { presetBeautifulThings } from './src/preset'

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons(),
    presetBeautifulThings()
  ],
  content: {
    pipeline: {
      include: [
        /\.(vue|svelte|[jt]sx|mdx?|html)($|\?)/,
        'src/**/*.ts',
      ],
    },
  },
})
