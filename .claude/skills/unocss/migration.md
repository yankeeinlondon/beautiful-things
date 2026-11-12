# UnoCSS Wind4 versus Tailwind CSS v4

## Shared ground and important differences

Both generate utilities from discovered candidates and support responsive/state variants, arbitrary values, theme tokens, and modern CSS. Neither evaluates arbitrary JavaScript to discover runtime class strings. Compare the actual project and installed minor versions; Wind4 compatibility is not proof of identical behavior for every Tailwind v4 feature.

| Concern | UnoCSS + Wind4 | Tailwind v4 |
| --- | --- | --- |
| Model | Configurable engine with composable presets | Integrated utility framework and compiler |
| Configuration | Usually typed `uno.config.ts`; Wind4 has its own theme schema | CSS-first `@theme`, `@utility`, `@custom-variant`; legacy JS config is opt-in |
| Utility generation | Rules and variants supplied by Wind4, extensible with regex matchers | Framework utilities, functional utilities, custom CSS utilities and variants |
| Build integration | Vite, CLI, PostCSS and other integrations; optional layer processors | Dedicated Vite, PostCSS and CLI packages; native engine and Lightning CSS integration |
| Source discovery | Build pipeline and/or explicit filesystem inputs; plain JS/TS need attention | Automatic source detection with exclusions; `@source` registers extra inputs |
| Dynamic values | Complete maps, finite string safelists, CSS variables | Complete maps, `@source inline(...)` candidates, CSS variables |
| Tokens | Wind4 config emits CSS variables on demand; `font`, `text`, `breakpoint` keys | CSS `@theme` namespaces such as `--font-*`, `--text-*`, `--breakpoint-*` |
| Reset | Included by Wind4, configurable with `preflights.reset` | Preflight included by the standard `@import "tailwindcss"` |
| Reuse | Shortcuts and custom presets; optional directives transformer | Components, CSS utilities and `@apply`; not UnoCSS shortcut config |
| Markup extensions | Optional Attributify and variant-group transformer | Standard class syntax; no equivalent built-in Attributify mode |
| Icons and fonts | Optional Icons and Web Fonts presets | Choose external tooling, assets or plugins; no direct core equivalent |
| Extension compatibility | UnoCSS presets/rules/variants | Tailwind plugins/CSS directives; cannot be dropped into UnoCSS unchanged |
| Layers | Internal ordering; native `@layer` output is configurable | Standard output uses native cascade layers |

Sources for the comparison: [Tailwind v4 architecture](https://tailwindcss.com/blog/tailwindcss-v4), [theme variables](https://tailwindcss.com/docs/theme), [source detection](https://tailwindcss.com/docs/detecting-classes-in-source-files), [upgrade and compatibility changes](https://tailwindcss.com/docs/upgrade-guide), [Wind4](https://unocss.dev/presets/wind4).

## Equivalent token intent, different configuration

Tailwind v4 stylesheet:

```css
@import "tailwindcss";
@theme {
  --color-brand: #2563eb;
  --font-display: Georgia, serif;
  --radius-panel: 0.75rem;
}
```

UnoCSS configuration:

```ts
import { defineConfig, presetWind4 } from 'unocss'

export default defineConfig({
  presets: [presetWind4()],
  theme: {
    colors: { brand: '#2563eb' },
    font: { display: 'Georgia, serif' },
    radius: { panel: '0.75rem' },
  },
})
```

Both can express `bg-brand font-display rounded-panel`; UnoCSS's Vite entry imports `virtual:uno.css`. Do not assume variable names, reset details, or variant output match. UnoCSS's directives transformer supports its documented `@apply`, `@screen`, and `theme()` behavior, not Tailwind's entire CSS configuration language.

## Choosing between them

UnoCSS fits projects needing custom rule grammars, composable presets, Attributify, or integrated CSS icon generation. Tailwind fits teams that want its CSS-first workflow and ecosystem of Tailwind-specific tooling/components. Existing team conventions, framework integration, browser targets, and dependency compatibility often matter more than theoretical flexibility.

Both have optimized compilers. Benchmark clean builds, incremental edits, generated CSS, and real application output before making speed or size claims. Tailwind v4 uses modern CSS and Lightning CSS; do not compare it to the old Tailwind JIT/PostCSS architecture. Wind4 also has modern browser constraints; syntax transforms alone cannot guarantee legacy browser support.

## Migration procedure

1. Inventory utility candidates, Tailwind plugins, `@theme`, `@utility`, `@custom-variant`, `@reference`, imports, source registrations, reset assumptions, and runtime-generated names.
2. Add UnoCSS beside the existing setup in a controlled branch. Configure Wind4 tokens and actual source inputs, and translate custom behavior to rules/presets/ordinary CSS. Keep PostCSS or Autoprefixer if another part of the project still needs them.
3. Change one representative route/component at a time. Avoid running two global resets or competing utility outputs in the final setup.
4. Check arbitrary values/variants, responsive states, dark mode, hover behavior, opacity, gradients, rings, shadows, transforms, and container queries actually used by the application. Compare rendered states and generated CSS, not only class spelling.
5. Replace each plugin-dependent feature deliberately. Test library distribution, production extraction, and supported browsers. Remove obsolete Tailwind packages/configuration only after their remaining callers are gone.

For Tailwind v3 migrations, Wind3 can reduce semantic changes. A later Wind3 → Wind4 upgrade is a separate step with theme-schema and output changes; see [wind4.md](wind4.md).
