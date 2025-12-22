# Setup & Configuration

Complete guide to setting up UnoCSS in Vue/TypeScript projects with advanced configuration patterns.

## Installation

```bash
# Core packages
npm i -D unocss

# Recommended presets
npm i -D @unocss/preset-wind3 @unocss/preset-attributify @unocss/preset-icons
```

## Vite Integration

**`vite.config.ts`**
```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'

export default defineConfig({
  plugins: [
    vue(),
    UnoCSS(), // Automatically looks for uno.config.ts
  ],
})
```

## Entry Point Setup

**`src/main.ts`**
```typescript
import { createApp } from 'vue'
import App from './App.vue'

// 1. CSS Reset (choose one)
import '@unocss/reset/tailwind.css'  // Tailwind-compatible reset
// import '@unocss/reset/normalize.css'  // Normalize.css
// import '@unocss/reset/eric-meyer.css' // Eric Meyer's reset

// 2. Generated UnoCSS styles (REQUIRED)
import 'virtual:uno.css'

// 3. DevTools (development only, optional)
if (import.meta.env.DEV) {
  import('virtual:unocss-devtools')
}

createApp(App).mount('#app')
```

## Production-Ready Configuration

**`uno.config.ts`**
```typescript
import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetTypography,
  presetWebFonts,
  presetWind4,
  transformerDirectives,
  transformerVariantGroup,
  transformerCompileClass,
} from 'unocss'

export default defineConfig({
  // 1. Presets
  presets: [
    presetWind4(),              // Latest Tailwind v4 compatible utilities
    presetAttributify(),        // Attribute mode: bg="blue-500"
    presetIcons({
      scale: 1.2,
      warn: true,
      extraProperties: {
        'display': 'inline-block',
        'vertical-align': 'middle',
      },
    }),
    presetTypography(),         // .prose class for content
    presetWebFonts({
      provider: 'bunny',        // Privacy-friendly Google Fonts alternative
      fonts: {
        sans: 'Inter:400,600,700',
        mono: 'Fira Code',
      },
    }),
  ],

  // 2. Transformers (order matters)
  transformers: [
    transformerDirectives(),     // Enables @apply and theme() in CSS
    transformerVariantGroup(),   // Enables hover:(bg-red text-white)
    transformerCompileClass(),   // Opt-in grouping via :uno: prefix
  ],

  // 3. Shortcuts
  shortcuts: {
    // Static shortcuts
    'btn': 'px-4 py-1 rounded inline-block bg-teal-600 text-white cursor-pointer hover:bg-teal-700 disabled:cursor-default disabled:bg-gray-600 disabled:opacity-50',
    'flex-center': 'flex items-center justify-center',

    // Dynamic shortcuts
    [/^btn-(.*)$/, ([, c]) => `bg-${c}-400 text-${c}-100 px-4 py-1 rounded`],
  },

  // 4. Theme customization
  theme: {
    colors: {
      brand: {
        primary: '#007bff',
        secondary: '#6c757d',
      },
    },
    breakpoints: {
      xs: '320px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
  },

  // 5. Safelist (for dynamic classes)
  safelist: [
    'i-mdi-check',
    'i-mdi-error',
  ],
})
```

## Transformers

### transformerDirectives

Enables Tailwind-style directives in `<style>` blocks:

```vue
<style scoped>
.custom-button {
  @apply px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600;
}

.container {
  max-width: theme('breakpoints.lg');
}
</style>
```

### transformerVariantGroup

Group variants to reduce repetition:

```html
<!-- Before -->
<div class="hover:bg-blue-500 hover:text-white hover:border-blue-700">

<!-- After -->
<div class="hover:(bg-blue-500 text-white border-blue-700)">
```

### transformerCompileClass

Compile multiple utilities into a single class at build time:

```html
<!-- Development: multiple utilities -->
<div class=":uno: flex flex-col items-center p-4 bg-white rounded shadow">

<!-- Production: compiles to single class -->
<div class="uno-x8k2l">
```

This drastically reduces HTML size in production.

## TypeScript Support for Attributify

When using `presetAttributify`, add type definitions for Vue:

**`shims-unocss.d.ts`**
```typescript
import type { AttributifyAttributes } from '@unocss/preset-attributify'

declare module '@vue/runtime-dom' {
  interface HTMLAttributes extends AttributifyAttributes {}
}
```

## Custom Rules

Create utilities using Regular Expressions:

```typescript
export default defineConfig({
  rules: [
    // Custom margin utility: m-1, m-2.5, etc.
    [/^m-([\d.]+)$/, ([, d]) => ({ margin: `${Number(d) * 0.25}rem` })],

    // Custom hex background: custom-bg-hex-121212
    [/^custom-bg-hex-(.+)$/, ([, hex]) => ({ 'background-color': `#${hex}` })],

    // Gap with steps: gap-step-1 = 0.5rem, gap-step-2 = 1rem
    [/^gap-step-(\d+)$/, ([, step]) => ({ gap: `${Number(step) * 0.5}rem` })],
  ],
})
```

## Presets (Wind3 vs Wind4)

- **`presetWind3`** - Tailwind v3 compatible
- **`presetWind4`** - Tailwind v4 compatible (newer)
- **`presetUno`** - Default preset combining Wind, Attributify, Icons

Choose `presetWind4` for new projects or when migrating from Tailwind v4.

## Development Tools

### Inspector

Access at `http://localhost:5173/__unocss/` to:
- View all generated CSS
- Inspect which classes are matched per file
- Test utilities in the REPL
- Analyze bundle size and usage

### DevTools Overlay

The DevTools plugin enables a MutationObserver that detects classes added manually in browser DevTools:

```typescript
if (import.meta.env.DEV) {
  import('virtual:unocss-devtools')
}
```

This allows you to experiment with utilities directly in Chrome/Firefox DevTools and see them applied in real-time.

## Layer Separation

Import specific layers if you need granular control:

```typescript
import 'virtual:uno:base.css'
import 'virtual:uno:custom.css'
import 'virtual:uno.css' // All other layers
```

## Resources

- [UnoCSS Config Reference](https://unocss.dev/config/)
- [Preset Wind Documentation](https://unocss.dev/presets/wind)
- [Transformer Documentation](https://unocss.dev/transformers/)
