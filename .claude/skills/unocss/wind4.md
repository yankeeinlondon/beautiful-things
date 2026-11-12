# Wind4 baseline

## Selection and configuration

`@unocss/preset-wind4` supplies utilities and variants inspired by Tailwind v4 while retaining UnoCSS conventions. It replaces the Wind3 baseline; normally use one of them, not both. Imports from `unocss` are convenient; a standalone installation can instead import `presetWind4` from `@unocss/preset-wind4`.

```ts
import { defineConfig, presetWind4 } from 'unocss'

export default defineConfig({
  presets: [presetWind4({
    preflights: {
      reset: true,
      theme: 'on-demand',
      property: true,
    },
  })],
  theme: {
    colors: { brand: { 500: '#2563eb', 600: '#1d4ed8' } },
    font: { display: 'Georgia, serif' },
    text: { hero: { fontSize: '3rem', lineHeight: '1.1', letterSpacing: '-0.02em' } },
    radius: { panel: '0.75rem' },
    breakpoint: { sm: '40rem', md: '48rem', lg: '64rem', xl: '80rem', '2xl': '96rem' },
    spacing: { gutter: '1.5rem' },
  },
})
```

```html
<section class="bg-brand-500 hover:bg-brand-600 rounded-panel p-gutter md:p-8">
  <h1 class="font-display text-hero">Heading</h1>
</section>
```

## Reset and generated CSS

In 66.12.0 reset is enabled by default. Use `preflights: { reset: false }` if the host already owns the reset; a component library should let its consumer choose. Theme variables default to on-demand generation; use `theme: true` under `preflights` when external CSS needs otherwise-unused tokens. Disabling theme emission can leave variable-dependent utilities unresolved.

Wind4 also generates property initialization and theme dependencies. Its `properties`, `theme`, and `base` internal layers precede utilities. Preserve these when customizing output or importing individual layers. Internal layers are distinct from native `@layer`; see [shortcuts-layers.md](shortcuts-layers.md).

## Porting a Wind3 theme

| Wind3 key | Wind4 key |
| --- | --- |
| `fontFamily` | `font` |
| `fontSize`, `lineHeight`, `letterSpacing` | `text.<name>.fontSize`, `.lineHeight`, `.letterSpacing` |
| standalone leading / tracking scales | `leading` / `tracking` |
| `borderRadius`, `boxShadow`, `easing` | `radius`, `shadow`, `ease` |
| `breakpoints`, `verticalBreakpoints` | `breakpoint`, `verticalBreakpoint` |
| width/height and min/max size scales | `spacing` |
| `transitionProperty` | `property` |
| `container.maxWidth` | `containers.maxWidth` |

Use types from `@unocss/preset-wind4/theme` to check custom configuration; declare that package directly when importing its subpaths under pnpm. Do not mechanically carry Tailwind's CSS `@theme` or Wind3 keys into this object. Check breakpoint replacement/merging behavior before defining a partial scale; specify the intended full scale when in doubt.

## Compatibility boundary

Test important arbitrary values, variants, dark mode, color opacity, transforms, shadows, and plugin-dependent classes during migration. Familiar class names do not prove identical generated CSS. Wind4 relies on modern CSS features; a Lightning CSS target cannot polyfill every browser feature. Use [migration.md](migration.md) for the Tailwind v4 comparison and a migration procedure.

Sources: [Wind4 documentation](https://unocss.dev/presets/wind4), [66.12.0 implementation and types](https://github.com/unocss/unocss/tree/v66.12.0/packages-presets/preset-wind4).
