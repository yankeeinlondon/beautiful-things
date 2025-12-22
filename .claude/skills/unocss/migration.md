# Migrating from Tailwind CSS

UnoCSS provides Tailwind compatibility presets that make migration straightforward. Most existing classes work immediately without changes.

## Quick Migration Overview

1. Replace Tailwind dependencies with UnoCSS
2. Convert `tailwind.config.js` to `uno.config.ts`
3. Update entry file imports
4. Enable transformers for directives
5. Convert plugins to shortcuts

## Step 1: Installation

```bash
# Remove Tailwind
npm uninstall tailwindcss postcss autoprefixer

# Install UnoCSS
npm i -D unocss @unocss/preset-wind3
```

> **Note:** Use `@unocss/preset-wind3` for Tailwind v3 compatibility or `@unocss/preset-wind4` for Tailwind v4 compatibility.

## Step 2: Configuration Conversion

### Tailwind Config

**`tailwind.config.js`**
```javascript
module.exports = {
  content: ['./src/**/*.{vue,js,ts}'],
  theme: {
    extend: {
      colors: {
        brand: '#3b82f6',
        accent: '#10b981',
      },
      screens: {
        '3xl': '1920px',
      },
      spacing: {
        '128': '32rem',
      },
    }
  },
  plugins: [],
}
```

### UnoCSS Config

**`uno.config.ts`**
```typescript
import { defineConfig, presetWind3 } from 'unocss'

export default defineConfig({
  presets: [
    presetWind3(), // Tailwind v3 compatible utilities
  ],

  theme: {
    // Everything is 'extended' by default in UnoCSS
    colors: {
      brand: '#3b82f6',
      accent: '#10b981',
    },
    breakpoints: {
      '3xl': '1920px',
    },
    spacing: {
      '128': '32rem',
    },
  },
})
```

**Key Differences:**
- No `content` array needed (UnoCSS scans all files by default)
- No `extend` wrapper (everything is extended automatically)
- `screens` becomes `breakpoints`
- TypeScript by default

## Step 3: Entry File Updates

### Before (Tailwind)

**`src/main.ts`**
```typescript
import { createApp } from 'vue'
import App from './App.vue'
import './index.css' // Contains @tailwind directives

createApp(App).mount('#app')
```

**`src/index.css`**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom styles */
.custom-class {
  @apply bg-blue-500 text-white;
}
```

### After (UnoCSS)

**`src/main.ts`**
```typescript
import { createApp } from 'vue'
import App from './App.vue'

// CSS Reset (Tailwind compatible)
import '@unocss/reset/tailwind.css'

// Generated UnoCSS utilities
import 'virtual:uno.css'

createApp(App).mount('#app')
```

**Delete or convert `src/index.css`:**
- Remove `@tailwind` directives (UnoCSS handles this)
- Move custom styles to `uno.config.ts` shortcuts or keep as regular CSS

## Step 4: Handling @apply Directives

UnoCSS doesn't support `@apply` by default. Enable the transformer:

**`uno.config.ts`**
```typescript
import { defineConfig, presetWind3, transformerDirectives } from 'unocss'

export default defineConfig({
  presets: [presetWind3()],
  transformers: [
    transformerDirectives(), // Enable @apply
  ],
})
```

**Vue Component with @apply:**
```vue
<style scoped>
.btn-primary {
  @apply bg-brand text-white px-4 py-2 rounded-lg hover:bg-blue-600;
}

.container {
  max-width: theme('breakpoints.lg');
}
</style>
```

## Step 5: Converting Plugins to Shortcuts

Tailwind plugins are typically better as UnoCSS shortcuts.

### Before (Tailwind Plugin)

```javascript
// tailwind.config.js
plugins: [
  function({ addComponents }) {
    addComponents({
      '.card': {
        padding: '1rem',
        borderRadius: '0.5rem',
        border: '1px solid gray',
      },
      '.btn': {
        padding: '0.5rem 1rem',
        fontWeight: '600',
        borderRadius: '0.375rem',
      }
    })
  }
]
```

### After (UnoCSS Shortcuts)

```typescript
// uno.config.ts
export default defineConfig({
  shortcuts: {
    // Static shortcuts
    'card': 'p-4 rounded-lg border border-gray-300',
    'btn': 'px-4 py-2 font-semibold rounded',

    // Composed shortcuts
    'btn-primary': 'btn bg-blue-500 text-white hover:bg-blue-600',
    'btn-secondary': 'btn bg-gray-500 text-white hover:bg-gray-600',

    // Dynamic shortcuts
    [/^btn-(.*)$/, ([, color]) => `btn bg-${color}-500 text-white hover:bg-${color}-600`],
  },
})
```

**Benefits:**
- Faster (no plugin execution overhead)
- More readable
- TypeScript support
- Dynamic patterns with regex

## Step 6: Vite Configuration

### Before (Tailwind)

**`vite.config.ts`**
```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  css: {
    postcss: {
      plugins: [
        require('tailwindcss'),
        require('autoprefixer'),
      ],
    },
  },
})
```

### After (UnoCSS)

**`vite.config.ts`**
```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'

export default defineConfig({
  plugins: [
    vue(),
    UnoCSS(), // No PostCSS needed
  ],
})
```

**Benefits:**
- Remove PostCSS dependency
- Faster builds (no PostCSS processing)
- Simpler configuration

## Step 7: Feature Comparison

| Feature | Tailwind | UnoCSS Migration |
|---------|----------|------------------|
| **`@tailwind base`** | In CSS file | `import '@unocss/reset/tailwind.css'` |
| **Purging** | `content: []` | No config needed (auto-scans) |
| **Arbitrary Values** | `bg-[#121212]` | Works the same |
| **Group Hover** | `group-hover:` | Works with `presetWind3` |
| **Plugins** | JS API | Convert to `shortcuts` |
| **JIT Mode** | `mode: 'jit'` | Always on (no config) |
| **Dark Mode** | `darkMode: 'class'` | Works automatically |

## Step 8: Testing Migration

After migration, verify these common patterns work:

```html
<!-- Responsive Design -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">

<!-- Dark Mode -->
<div class="bg-white dark:bg-gray-900">

<!-- Hover States -->
<button class="bg-blue-500 hover:bg-blue-600">

<!-- Arbitrary Values -->
<div class="top-[117px] bg-[#custom]">

<!-- Group Modifier -->
<div class="group">
  <span class="group-hover:text-blue-500">
</div>
```

## Step 9: Optional Enhancements

Once migrated, take advantage of UnoCSS-specific features:

### Attributify Mode

```bash
npm i -D @unocss/preset-attributify
```

```typescript
// uno.config.ts
import { presetAttributify } from 'unocss'

export default defineConfig({
  presets: [
    presetWind3(),
    presetAttributify(),
  ],
})
```

**Usage:**
```html
<!-- Before -->
<div class="bg-blue-500 text-white p-4 rounded-lg">

<!-- After -->
<div bg="blue-500" text="white" p="4" border="rounded-lg">
```

### Pure CSS Icons

```bash
npm i -D @unocss/preset-icons @iconify-json/mdi
```

```typescript
// uno.config.ts
import { presetIcons } from 'unocss'

export default defineConfig({
  presets: [
    presetWind3(),
    presetIcons(),
  ],
})
```

**Usage:**
```html
<div class="i-mdi-home text-xl" />
<div class="i-mdi-check text-green-500" />
```

### Variant Groups

```bash
npm i -D @unocss/transformer-variant-group
```

```typescript
// uno.config.ts
import { transformerVariantGroup } from 'unocss'

export default defineConfig({
  transformers: [
    transformerVariantGroup(),
  ],
})
```

**Usage:**
```html
<!-- Before -->
<div class="hover:bg-blue-500 hover:text-white hover:border-blue-700">

<!-- After -->
<div class="hover:(bg-blue-500 text-white border-blue-700)">
```

## Common Migration Issues

### Issue: `@apply` Not Working

**Solution:** Enable `transformerDirectives`:

```typescript
import { transformerDirectives } from 'unocss'

export default defineConfig({
  transformers: [transformerDirectives()],
})
```

### Issue: Custom Fonts Not Loading

**Solution:** Use `presetWebFonts`:

```bash
npm i -D @unocss/preset-web-fonts
```

```typescript
import { presetWebFonts } from 'unocss'

export default defineConfig({
  presets: [
    presetWebFonts({
      provider: 'bunny',
      fonts: {
        sans: 'Inter:400,600,700',
        mono: 'Fira Code',
      },
    }),
  ],
})
```

### Issue: Dynamic Classes Not Generated

**Solution:** Use safelist or static mapping:

```typescript
// Option 1: Safelist
export default defineConfig({
  safelist: [
    'text-red-500',
    'text-blue-500',
    'bg-green-500',
  ],
})

// Option 2: Static mapping in component
const colorMap = {
  red: 'text-red-500',
  blue: 'text-blue-500',
}
```

### Issue: Layer Order Conflicts

**Solution:** Define explicit layers:

```typescript
export default defineConfig({
  layers: {
    base: -1,
    utilities: 1,
    custom: 2,
  },
})
```

## Performance Improvements

After migration, expect:

- **Build Time:** 2-5x faster (no PostCSS)
- **HMR:** Near-instant updates
- **Bundle Size:** Slightly smaller (more efficient generation)
- **Dev Server:** Faster startup

## Related

- [Setup Guide](./setup.md) - Complete UnoCSS setup
- [Custom Design Tokens](./custom-tokens.md) - Advanced theming beyond Tailwind
- [Inspector](./inspector.md) - Debugging utilities
