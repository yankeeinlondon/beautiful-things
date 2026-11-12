# Shortcuts and cascade control

## Static and dynamic shortcuts

Static shortcuts may use an object. When mixing static and regex entries, use an array:

```ts
import { defineConfig, presetWind4 } from 'unocss'

export default defineConfig({
  presets: [presetWind4()],
  shortcuts: [
    ['app-btn', 'inline-flex items-center px-4 py-2 rounded-lg transition-colors'],
    ['app-btn-primary', 'app-btn bg-blue-600 text-white hover:bg-blue-700'],
    [/^app-btn-(red|green)$/, ([, color]) =>
      `app-btn bg-${color}-600 text-white hover:bg-${color}-700`],
  ],
})
```

The regex expands a complete candidate like `app-btn-red`. It does not discover a runtime expression such as `app-btn-${color}`. Compose shortcuts without cycles and constrain dynamic inputs. A small shortcut is useful for repeated component patterns; component-local CSS and `@apply` (with the directives transformer) are also valid choices. Choose based on ownership and readability, without unmeasured performance claims.

## Internal layers versus native cascade layers

UnoCSS's `layers` orders generated blocks. Assign the layer to the actual shortcut/rule; declaring an unused layer does nothing:

```ts
import { defineConfig, presetWind4 } from 'unocss'

export default defineConfig({
  presets: [presetWind4()],
  layers: { 'app-components': -1 },
  shortcuts: [
    ['app-card', 'p-6 rounded-xl bg-white', { layer: 'app-components' }],
  ],
  rules: [
    ['app-isolate', { isolation: 'isolate' }, { layer: 'app-components' }],
  ],
  outputToCssLayers: true,
})
```

`outputToCssLayers: true` emits native CSS `@layer` wrappers. Without it, internal layers primarily determine stylesheet source order. A higher layer number does not increase selector specificity; equal-specificity rules later in source order win only when other cascade conditions agree. Class attribute order does not decide the winner.

With native layers, layer ordering participates in the cascade before specificity. Normal unlayered styles outrank layered styles, and important declarations reverse layer precedence. Check third-party styles and the emitted layer order when enabling this on an existing application. Preserve Wind4's reset/theme/property output.

Vite global mode can split imports with `uno:app-components.css` and `uno.css` for remaining layers; prefer one import unless insertion between stylesheets is needed. Moving an internal layer is not a substitute for verifying the browser's computed styles.

Sources: [shortcuts](https://unocss.dev/config/shortcuts), [UnoCSS layers](https://unocss.dev/config/layers), [CSS cascade layers](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer).
