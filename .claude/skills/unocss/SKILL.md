---
name: unocss
description: Expert knowledge for building high-performance UIs with UnoCSS, an instant atomic CSS engine with on-demand utility generation, pure CSS icons, attributify mode, and extreme customization via presets, shortcuts, and regex rules
last_updated: 2025-12-22T00:00:00Z
hash: 6c712044239739ab
---

# UnoCSS

UnoCSS is not a traditional CSS framework but a high-performance **Atomic CSS Engine**. Unlike Tailwind which ships a pre-defined set of utilities, UnoCSS generates utilities on-demand with zero built-in rules. Created by Anthony Fu, it's designed to be extremely fast (up to 5x faster than Tailwind JIT) and fully extensible through presets.

## Core Principles

- **Engine over Framework** - UnoCSS has zero built-in rules; everything comes from presets that generate only what you use
- **On-Demand Generation** - Utilities are generated as you use them, not purged from a large preset
- **Preset-First Architecture** - Use `presetWind3/4` for Tailwind compatibility, or create custom presets for your design system
- **Import Virtual CSS** - Always include `import 'virtual:uno.css'` in your `main.ts` - it's the heart of the engine
- **Use the Inspector** - Access `/__unocss/` during development to debug which classes are being generated and why
- **Shortcuts over @apply** - Define reusable patterns in `uno.config.ts` shortcuts instead of CSS `@apply` for better performance
- **Embrace Attributify** - Use `bg="blue-500 hover:blue-600"` instead of long class strings for better readability in Vue templates
- **Safelist Dynamic Classes** - UnoCSS uses static analysis; add dynamically generated classes to `safelist` or use lookup objects
- **Design Tokens via Theme** - Don't hardcode values; use the `theme` object for colors, spacing, and breakpoints
- **Component Libraries Need Presets** - Export a `presetMyLib()` function with prefixed shortcuts for library consumers

## Quick Setup (Vite + Vue)

```bash
npm i -D unocss @unocss/preset-wind3
```

**`vite.config.ts`**
```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'

export default defineConfig({
  plugins: [vue(), UnoCSS()],
})
```

**`uno.config.ts`**
```typescript
import { defineConfig, presetWind3, presetAttributify, presetIcons } from 'unocss'

export default defineConfig({
  presets: [
    presetWind3(),      // Tailwind v3 compatible utilities
    presetAttributify(), // Enable attribute mode
    presetIcons(),      // Pure CSS icons from Iconify
  ],
})
```

**`src/main.ts`**
```typescript
import { createApp } from 'vue'
import App from './App.vue'

import '@unocss/reset/tailwind.css'  // CSS reset
import 'virtual:uno.css'             // Generated utilities

createApp(App).mount('#app')
```

## Standout Features

### Attributify Mode

Organize utilities into semantic attributes instead of a single long class string:

```html
<!-- Before -->
<button class="bg-blue-400 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded">
  Button
</button>

<!-- After -->
<button
  bg="blue-400 hover:blue-500"
  text="white"
  font="bold"
  p="y-2 x-4"
  border="rounded"
>
  Button
</button>
```

### Pure CSS Icons

Use 100,000+ icons from Iconify as pure CSS classes (no JavaScript/SVG loading):

```html
<div class="i-mdi-alarm text-orange-500" />
<div class="i-logos-vue text-3xl" />
```

### Dynamic Rules

Create custom utilities using Regular Expressions:

```typescript
export default defineConfig({
  rules: [
    // m-1, m-2.5 → margin in rem
    [/^m-([\d.]+)$/, ([, d]) => ({ margin: `${Number(d) * 0.25}rem` })],

    // custom-bg-hex-121212 → background-color: #121212
    [/^custom-bg-hex-(.+)$/, ([, hex]) => ({ 'background-color': `#${hex}` })],
  ],
})
```

## Shortcuts

Define reusable UI patterns in your config:

```typescript
export default defineConfig({
  shortcuts: {
    // Static shortcuts
    'btn': 'px-4 py-2 rounded inline-block cursor-pointer transition-colors',
    'btn-primary': 'btn bg-blue-500 text-white hover:bg-blue-600',
    'flex-center': 'flex items-center justify-center',

    // Dynamic shortcuts (btn-red, btn-blue)
    [/^btn-(.*)$/, ([, c]) => `btn bg-${c}-500 text-white hover:bg-${c}-600`],
  },
})
```

## Handling Dynamic Classes

UnoCSS cannot see classes generated at runtime via string concatenation. Use one of these strategies:

**Strategy 1: Static Mapping (Recommended)**
```vue
<script setup lang="ts">
const statusStyles: Record<string, string> = {
  success: 'bg-green-500 text-white',
  error: 'bg-red-500 text-white',
  warning: 'bg-yellow-400 text-black',
}

defineProps<{ type: keyof typeof statusStyles }>()
</script>

<template>
  <div :class="statusStyles[type]">
    <slot />
  </div>
</template>
```

**Strategy 2: Safelist**
```typescript
export default defineConfig({
  safelist: [
    'text-red-500',
    'text-blue-500',
    'text-green-500',
  ],
})
```

## Topics

### Setup & Configuration
- [Setup Guide](./setup.md) - Complete setup, transformers, and advanced config patterns
- [Inspector & Debugging](./inspector.md) - Using the `/__unocss/` inspector and DevTools

### Customization
- [Custom Design Tokens](./custom-tokens.md) - Typography scales, CSS variables, fluid theming, and custom variants
- [Shortcuts & Layers](./shortcuts-layers.md) - Organizing shortcuts, CSS layers, and multi-file configurations

### Advanced Usage
- [Component Libraries](./component-libraries.md) - Building component libraries with UnoCSS presets, prefixing, and theming
- [Migrating from Tailwind](./migration.md) - Step-by-step guide to migrate from Tailwind CSS to UnoCSS

## Common Patterns

### Variant Groups
```html
<!-- Instead of: hover:bg-blue-500 hover:text-white hover:border-blue-700 -->
<div class="hover:(bg-blue-500 text-white border-blue-700)">
  Content
</div>
```

### Compile Class (Production Optimization)
```html
<!-- Compiles to single class name at build time -->
<div class=":uno: flex flex-col items-center p-4">
  Content
</div>
```

### CSS Variables with Theme
```typescript
export default defineConfig({
  theme: {
    colors: {
      brand: {
        primary: 'var(--brand-primary)',
        secondary: 'var(--brand-secondary)',
      }
    }
  },
  preflights: [
    {
      getCSS: () => `
        :root {
          --brand-primary: #0ea5e9;
          --brand-secondary: #6366f1;
        }
        .dark {
          --brand-primary: #38bdf8;
          --brand-secondary: #818cf8;
        }
      `
    }
  ]
})
```

## UnoCSS vs. Tailwind

| Feature | Tailwind CSS | UnoCSS |
|---------|--------------|---------|
| **Engine** | PostCSS | Custom Engine (no PostCSS) |
| **Performance** | Fast (JIT) | Ultra-Fast (5x faster) |
| **Configuration** | Opinionated | Zero-base (presets only) |
| **Icons** | Requires plugins | Built-in via `presetIcons` |
| **Bundle Size** | Small (purged) | Minimal (only matched) |
| **Customization** | Plugin API | Regex Rules + Presets |

## Resources

- [Official Docs](https://unocss.dev)
- [GitHub](https://github.com/unocss/unocss)
- [Interactive Playground](https://unocss.dev/play/)
- [Iconify Icon Search](https://iconify.design/)
- [Vitesse Template](https://github.com/antfu/vitesse) - Production-ready Vue starter with UnoCSS
