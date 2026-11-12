# Setup, extraction, and transformers

## Minimal Vite + Vue setup

In an existing Vue/Vite application, install `unocss` as a development dependency with the project's package manager (this repo uses `pnpm add -D unocss`). Its umbrella package exports the presets and transformers below; standalone packages are an alternative, not additional mandatory installs.

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'

export default defineConfig({ plugins: [UnoCSS(), vue()] })
```

```ts
// uno.config.ts
import { defineConfig, presetWind4 } from 'unocss'

export default defineConfig({ presets: [presetWind4()] })
```

Import `virtual:uno.css` in the application entry (or Storybook preview entry). Wind4 includes a reset; configure that preset rather than adding a second reset. The virtual import applies to Vite global mode, not every UnoCSS integration. Nuxt, scoped modes, and CLI output have their own entry mechanisms.

## Optional source transformers

```ts
// uno.config.ts
import {
  defineConfig, presetWind4,
  transformerDirectives, transformerVariantGroup, transformerCompileClass,
} from 'unocss'

export default defineConfig({
  presets: [presetWind4()],
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
    transformerCompileClass(),
  ],
})
```

With these enabled, respectively:

```css
/* An application stylesheet or Vue style block */
.action { @apply px-4 py-2 bg-blue-600 text-white; }
```

```html
<div class="hover:(bg-blue-600 text-white)">Grouped variants</div>
<div class=":uno: flex items-center p-4">Compiled utility group</div>
```

Compile-class rewrites marked groups to generated classes; measure its effect before treating it as a size optimization. Transformers rewrite source before generation. [Processors](lightningcss.md) transform generated CSS. Neither makes runtime class concatenation statically discoverable.

## Extraction and dynamic values

Vite scans supported modules in its pipeline. Plain `.ts` and `.js` files are excluded by default, so maps in those files need explicit inclusion. Files outside the module graph can use filesystem extraction:

```ts
import { defineConfig, presetWind4 } from 'unocss'

export default defineConfig({
  presets: [presetWind4()],
  content: {
    filesystem: ['src/**/*.{vue,ts}', '.storybook/**/*.ts'],
  },
})
```

Keep a complete map in an extracted file:

```ts
export const statusStyles = {
  success: 'bg-green-600 text-white',
  error: 'bg-red-600 text-white',
} as const
export type Status = keyof typeof statusStyles
```

Use `statusStyles[status]` in the component. If candidates cannot live in scanned source, add concrete strings via `safelist: ['bg-green-600', 'bg-red-600']` or construct a finite string array in config. A regex is suitable for a rule/shortcut matcher, not a safelist entry. For unbounded runtime colors or lengths, use a CSS custom property and a static class such as `bg-[var(--item-color)]`.

See [extraction](https://unocss.dev/guide/extracting), [Vite integration](https://unocss.dev/integrations/vite), and the [transformer catalog](https://unocss.dev/presets/#transformers). Verify plugin ordering for the framework and transformers in use, especially React/JSX and Svelte.
