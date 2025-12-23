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
    filesystem: [
      'src/**/*.vue',
      'src/**/*.ts',
      'src/**/*.stories.ts',
      '.storybook/**/*.ts'
    ]
  },
})
