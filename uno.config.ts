import { defineConfig, presetWind4, presetAttributify, presetIcons } from 'unocss'
import { presetBeautifulThings } from './src/preset/index.ts'

export default defineConfig({
  presets: [
    presetWind4(),
    presetAttributify(),
    presetIcons(),
    presetBeautifulThings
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
