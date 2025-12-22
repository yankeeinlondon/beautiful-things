# Component Libraries

Using UnoCSS for component libraries requires a different approach than applications. Focus on predictability, encapsulation, and consumer experience.

## Design Philosophy

### Application vs Library

| Concern | Application | Component Library |
|---------|-------------|-------------------|
| **Priority** | Rapid development | Predictability & consumption |
| **Class Names** | Raw utilities (`flex p-4`) | Prefixed shortcuts (`ui-card`) |
| **Configuration** | Local `uno.config.ts` | Exported `presetMyLib()` |
| **Scanning** | `src/**` only | `content.pipeline` including `node_modules` |
| **Colors** | Hardcoded values | CSS Variables (`var(--primary)`) |

### Key Principles

1. **Semantic Internal Aliases** - Use shortcuts instead of raw utilities to abstract implementation details
2. **Preset as Delivery Mechanism** - Provide a `presetMyLib()` function alongside components
3. **Unique Prefix** - Namespace all utilities to prevent consumer conflicts
4. **CSS Variable Injection** - Use variables for easy theming without recompilation
5. **Safelist Dynamic Classes** - Pre-generate dynamically used classes

## Creating a Library Preset

### Preset Template

**`preset.ts`**
```typescript
import { definePreset } from 'unocss'

export interface MyLibOptions {
  /** @default 'my-lib' */
  prefix?: string
}

export const presetMyLib = definePreset((options: MyLibOptions = {}) => {
  const { prefix = 'my-lib' } = options

  return {
    name: 'unocss-preset-my-lib',

    // Dynamic safelist that respects custom prefix
    safelist: [
      new RegExp(`^${prefix}-btn-(sm|md|lg)$`),
      ...Array.from({ length: 5 }, (_, i) => `${prefix}-p-${i + 1}`),
    ],

    // Theme: CSS variables for consumer overrides
    theme: {
      colors: {
        primary: `var(--${prefix}-primary, #3b82f6)`,
        secondary: `var(--${prefix}-secondary, #64748b)`,
      },
    },

    // Shortcuts: Component-level abstractions
    shortcuts: [
      {
        [`${prefix}-btn`]: 'inline-flex items-center justify-center px-4 py-2 rounded-md transition-colors font-medium',
        [`${prefix}-btn-primary`]: `${prefix}-btn bg-primary text-white hover:bg-opacity-90`,
        [`${prefix}-card`]: 'p-6 rounded-xl border border-gray-200 bg-white shadow-sm',
      },

      // Dynamic shortcuts
      [new RegExp(`^${prefix}-btn-(sm|md|lg)$`), ([, size]) => {
        if (size === 'sm') return 'px-2 py-1 text-sm'
        if (size === 'md') return 'px-4 py-2 text-base'
        if (size === 'lg') return 'px-6 py-3 text-lg'
      }],
    ],

    // Custom rules
    rules: [
      [`${prefix}-glass`, {
        'backdrop-filter': 'blur(8px)',
        'background': 'rgba(255, 255, 255, 0.1)',
      }],
    ],

    // Lower priority than user utilities
    layers: {
      [prefix]: -1,
    },

    // Inject CSS variables
    preflights: [
      {
        getCSS: () => `
          :root {
            --${prefix}-primary: #3b82f6;
            --${prefix}-secondary: #64748b;
          }

          [data-theme='dark'], .dark {
            --${prefix}-primary: #60a5fa;
            --${prefix}-secondary: #94a3b8;
          }
        `
      }
    ],
  }
})
```

### Export from package.json

Make the preset easy to import:

```json
{
  "name": "my-component-lib",
  "exports": {
    ".": "./dist/index.js",
    "./preset": "./dist/preset.js"
  }
}
```

## Using the Preset in Components

**Component Example (Vue):**
```vue
<template>
  <button :class="[
    'my-lib-btn-primary',
    size ? `my-lib-btn-${size}` : ''
  ]">
    <slot />
  </button>
</template>

<script setup lang="ts">
defineProps<{
  size?: 'sm' | 'md' | 'lg'
}>()
</script>
```

## Consumer Setup

**User's `uno.config.ts`:**
```typescript
import { defineConfig, presetUno } from 'unocss'
import { presetMyLib } from 'my-component-lib/preset'

export default defineConfig({
  presets: [
    presetUno(),
    presetMyLib({ prefix: 'ui' }), // Customizable prefix
  ],

  // Scan library files in node_modules
  content: {
    pipeline: {
      include: [
        /\.(vue|svelte|[jt]sx|mdx?|html)($|\?)/,
        /.*\/my-component-lib\/.*\.js/,
      ],
    },
  },
})
```

## Why This Works

1. **Tree-shaking** - Unused components don't generate CSS
2. **Theming** - Users override CSS variables without touching JavaScript
3. **Encapsulation** - Prefix prevents conflicts with consumer styles
4. **Performance** - UnoCSS generates utilities at consumer's build time

## Handling Dynamic Classes

When components use dynamic props for styling:

**Problem:**
```javascript
// UnoCSS sees the template literal, not the actual class
const padding = `p-${props.size}`
```

**Solution: Safelist in Preset**
```typescript
export const presetMyLib = definePreset((options) => {
  const { prefix = 'my-lib' } = options

  return {
    safelist: [
      // Pre-generate common variations
      ...Array.from({ length: 5 }, (_, i) => `p-${i + 1}`),

      // Regex patterns
      /^my-lib-btn-(sm|md|lg)$/,
    ],
  }
})
```

## Theming with CSS Variables

### Provider Component

Create a theme provider that switches CSS variables:

**`ThemeProvider.vue`**
```vue
<template>
  <div :data-theme="mode" class="contents">
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  mode: 'light' | 'dark'
}>()
</script>
```

### Why CSS Variables?

1. **Zero Runtime Overhead** - UnoCSS generates CSS once; switching is browser-native
2. **User Freedom** - Consumers override variables without fighting the build system
3. **Encapsulation** - Scoped via prefix and `data-theme` attribute

**Consumer Override:**
```css
:root {
  --my-lib-primary: orange;
  --my-lib-secondary: purple;
}
```

## Content Scanning

### Why Scan `node_modules`?

UnoCSS only scans user project files by default. Libraries need explicit inclusion:

**Document this in your README:**
```typescript
// uno.config.ts (User Project)
export default defineConfig({
  content: {
    pipeline: {
      include: [
        /\.(vue|svelte|[jt]sx|mdx?|html)($|\?)/,
        /.*\/my-component-lib\/.*\.js/, // Scan compiled library code
      ],
    },
  },
})
```

### Why `.js` files?

Most libraries ship compiled JavaScript, not source `.vue`/`.tsx` files. UnoCSS extracts utility strings from compiled code.

## Layer Priority

Give library styles lower priority than user utilities:

```typescript
export const presetMyLib = definePreset((options) => {
  return {
    layers: {
      [options.prefix || 'my-lib']: -1, // Lower than default (0)
    },
  }
})
```

This ensures users can override library styles without `!important`.

## Multi-File Organization

For complex presets, organize by concern:

**`theme/colors.ts`**
```typescript
export const myColors = {
  brand: {
    primary: '#007bff',
    secondary: '#6c757d',
  },
}
```

**`theme/typography.ts`**
```typescript
import { Preset } from 'unocss'

export const presetMyTypography = (): Preset => ({
  name: 'my-typography-preset',
  rules: [
    ['text-huge', { 'font-size': '5rem', 'line-height': '1' }],
  ],
  shortcuts: {
    'h1': 'text-huge font-bold tracking-tighter',
  },
})
```

**`preset.ts`**
```typescript
import { definePreset, presetWind3 } from 'unocss'
import { presetMyTypography } from './theme/typography'
import { myColors } from './theme/colors'

export const presetMyLib = definePreset((options) => ({
  name: 'my-lib-preset',
  presets: [
    presetWind3(),
    presetMyTypography(),
  ],
  theme: {
    colors: myColors,
  },
}))
```

## Best Practices Summary

| Pattern | Implementation | Benefit |
|---------|---------------|---------|
| **Prefixing** | `prefix` option in preset | Prevents consumer conflicts |
| **CSS Variables** | `var(--${prefix}-primary)` | Easy theming without rebuild |
| **Shortcuts** | Semantic component classes | Abstract implementation details |
| **Safelist** | Dynamic regex patterns | Support runtime variations |
| **Content Scanning** | Include `node_modules` path | Detect library utilities |
| **Layer Priority** | `layers: { [prefix]: -1 }` | Allow user overrides |

## Related

- [Custom Design Tokens](./custom-tokens.md) - Advanced theming patterns
- [Setup Guide](./setup.md) - Configuration and transformers
