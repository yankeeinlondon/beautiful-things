import { definePreset } from 'unocss'

export interface BeautifulThingsOptions {
  /** @default 'bt' */
  prefix?: string
}

export const presetBeautifulThings = definePreset((options: BeautifulThingsOptions = {}) => {
  const {
    prefix = 'bt'
  } = options

  return {
    name: 'beautiful-things-preset',
    theme: {
      colors: {
        primary: 'var(--bt-primary)',
      }
    },
    shortcuts: [
      // Example shortcut
      {
        [`${prefix}-btn`]: 'px-4 py-2 rounded shadow-sm inline-block cursor-pointer',
      }
    ],
    rules: [
      // Example rule
      [/^bt-text-(.*)$/, ([, c]) => ({ color: c })]
    ]
  }
})
