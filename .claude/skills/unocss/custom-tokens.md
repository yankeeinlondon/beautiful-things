# Design tokens and custom behavior

## Wind4 tokens with runtime themes

Use Wind4's `font`, `text`, `radius`, and `breakpoint` schema (see [wind4.md](wind4.md)). Keep tokens in the theme when utilities should share them; use CSS variables for values that change without rebuilding.

```ts
import { defineConfig, presetWind4 } from 'unocss'

export default defineConfig({
  presets: [presetWind4()],
  theme: {
    colors: { brand: 'var(--app-brand)' },
    text: { hero: { fontSize: 'clamp(2rem, 5vw, 4rem)', lineHeight: '1.1' } },
    font: { display: 'Georgia, serif' },
    radius: { panel: '0.75rem' },
  },
  preflights: [{
    layer: 'app-tokens',
    getCSS: () => `
      :root { --app-brand: #2563eb; }
      [data-theme="dark"] { --app-brand: #93c5fd; }
    `,
  }],
  rules: [
    [/^gap-step-(\d+)$/, ([, step]) => ({ gap: `${Number(step) * 0.5}rem` })],
  ],
  variants: [
    (matcher) => {
      const prefix = 'parent-active:'
      if (!matcher.startsWith(prefix)) return matcher
      return {
        matcher: matcher.slice(prefix.length),
        selector: selector => `.active ${selector}`,
      }
    },
  ],
})
```

```html
<section class="active" data-theme="dark">
  <h1 class="font-display text-hero parent-active:text-brand">Heading</h1>
  <div class="grid gap-step-3">Content</div>
</section>
```

Prefer an existing utility or arbitrary value over a custom rule when it expresses the same intent. Give new rules a distinct prefix so they do not accidentally replace built-in spacing or color semantics. Anchor regex matchers, validate captured values, and return no result for unsupported tokens.

For a finite custom typography rule, expose complete class names in a scanned map. A rule that matches `text-token-${size}` does not make runtime values discoverable. Theme-generated variables are demand-driven; ensure external CSS dependencies are emitted explicitly when needed.

Use the Wind4 `Theme` type for theme-aware presets and custom rule context. Defaults are extended in many places, but do not assume every nested scale merges identically; inspect the resolved theme and generated CSS.

Sources: [theme](https://unocss.dev/config/theme), [rules](https://unocss.dev/config/rules), [variants](https://unocss.dev/config/variants). For this repository's `bt-` token delivery, read [component-libraries.md](component-libraries.md).
