# Component library presets

## Delivery contract

A library can ship compiled CSS, a UnoCSS preset, or both. Beautiful Things uses a preset, `bt-` aliases/variables, preset-delivered defaults, and a consumer-owned Wind4 baseline. Keep this contract unless the requested task changes it. A prefix avoids name collisions; it is not DOM or Shadow DOM isolation.

Consumers must generate every alias used by rendered components. Scanning compiled modules can keep generation demand-driven, but bundling and extraction happen at different stages: do not promise component-level tree shaking without inspecting the actual consumer build. Safelisted styles are generated even when a component is unused.

## Example preset

For the standalone type import below, declare `@unocss/preset-wind4` directly (matching the supported UnoCSS release). Do not rely on a transitive package being importable under pnpm.

The factory below is an implementation pattern; inspect the repository's actual export before calling it. A preset can also be exported as a plain object.

```ts
import { definePreset } from 'unocss'
import type { Theme } from '@unocss/preset-wind4/theme'

export const presetBeautifulThings = definePreset<undefined, Theme>(() => ({
  name: 'beautiful-things',
  layers: { 'bt-components': -1 },
  theme: {
    colors: { 'bt-primary': 'var(--bt-primary, #2563eb)' },
  },
  shortcuts: [
    ['bt-btn', 'inline-flex items-center justify-center rounded-lg font-medium',
      { layer: 'bt-components' }],
    ['bt-btn-primary', 'bt-btn bg-bt-primary text-white hover:bg-bt-primary/90',
      { layer: 'bt-components' }],
    ['bt-btn-sm', 'px-2 py-1 text-sm', { layer: 'bt-components' }],
    ['bt-btn-md', 'px-4 py-2 text-base', { layer: 'bt-components' }],
    ['bt-btn-lg', 'px-6 py-3 text-lg', { layer: 'bt-components' }],
  ],
  safelist: ['bt-btn-sm', 'bt-btn-md', 'bt-btn-lg'],
  preflights: [{
    layer: 'bt-tokens',
    getCSS: () => `
      :root { --bt-primary: #2563eb; }
      [data-theme="dark"] { --bt-primary: #93c5fd; }
    `,
  }],
}))
```

This preset does not install another reset or Wind4 instance. Its aliases are prefixed, while the baseline utilities composing them stay internal. Runtime size selection can use `bt-btn-${size}` only because the finite variants are explicitly safelisted. Prefer literal maps when practical. Regex safelist entries are invalid.

Declaring `layers: { 'bt-components': -1 }` alone would not move shortcuts into it; each entry above assigns its layer. Test consumer utility overrides in the browser, especially variant selectors and native CSS layers. Defaults in `:root` may need consumer override ordering; component-local variable overrides also inherit normally.

## Consumer configuration

```ts
import { defineConfig, presetWind4 } from 'unocss'
import { presetBeautifulThings } from 'beautiful-things/preset'

export default defineConfig({
  presets: [presetWind4(), presetBeautifulThings()],
  content: {
    filesystem: ['node_modules/beautiful-things/dist/**/*.{js,mjs}'],
  },
})
```

The path is illustrative: match actual package exports and installed files. Filesystem extraction includes library code even when the build pipeline excludes `node_modules`; it can scan unused components too. Alternatively allow specific compiled modules in `content.pipeline.include` **and account for `content.pipeline.exclude` filtering them out**. Preserve application scanning patterns when customizing filters. Explicit safelists for all public aliases are another, less selective delivery strategy.

Expose the preset with a package subpath export and generated types. Test a minimal consumer against the packed package, not only source files: verify aliases, dynamic states, variable overrides, and CSS delivery in production. Do not unconditionally download web fonts or install a global reset from a reusable library preset.

Sources: [presets](https://unocss.dev/config/presets), [extraction](https://unocss.dev/guide/extracting), [safelists](https://unocss.dev/config/safelist), [layers](https://unocss.dev/config/layers).
