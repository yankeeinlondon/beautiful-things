# Iconify CSS icons

Install only the collections in use, for example `pnpm add -D @iconify-json/tabler`. `presetIcons` is exported by `unocss` or the standalone `@unocss/preset-icons` package.

```ts
import { defineConfig, presetIcons, presetWind4 } from 'unocss'

export default defineConfig({
  presets: [presetWind4(), presetIcons({
    warn: true,
    extraProperties: { display: 'inline-block', 'vertical-align': 'middle' },
  })],
})
```

```html
<button type="button" aria-label="Search">
  <span class="i-tabler-search text-xl text-blue-600" aria-hidden="true"></span>
</button>
```

Names follow `i-<collection>-<icon>` (colon separators also work). Matched icons become CSS containing SVG data: monochrome icons generally use a mask and `currentColor`, so text color utilities recolor them. Multicolor icons generally use a background image and preserve their own colors. `text-xl` controls the em-based size; `scale` changes the preset's sizing multiplier. Explicit `mode: 'mask'` or `'bg'` can override automatic selection when appropriate.

This avoids a client icon-component runtime for static icons. It still embeds SVG data and may be affected by content security policy; it does not eliminate all image data or CSS cost. Prefer SVG components for rich per-path interaction or animation. Label the control, and hide decorative icons from assistive technology.

Use a finite map of complete icon names for dynamic choices, or concrete safelist entries. Check the installed collection actually contains each name. For application-owned SVGs, `collections` accepts custom loaders; browser/runtime configurations need explicit collection data or loaders rather than assuming Node package resolution.

Source: [Icons preset and collection loading](https://unocss.dev/presets/icons).
