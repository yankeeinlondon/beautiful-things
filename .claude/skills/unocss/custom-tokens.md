# Custom Design Tokens

Build sophisticated design systems with custom typography scales, CSS variables, and dynamic theming.

## Typography Scales

Create custom typography tokens using dynamic rules:

**`uno.config.ts`**
```typescript
import { defineConfig, presetWind3 } from 'unocss'

export default defineConfig({
  presets: [presetWind3()],

  theme: {
    lineHeights: {
      tight: '1.2',
      relaxed: '1.625',
    },
  },

  rules: [
    // Usage: text-token-display-1, text-token-body-base
    [/^text-token-(.+)$/, ([, name], { theme }) => {
      const tokens: Record<string, any> = {
        'display-1': {
          'font-size': '4rem',
          'font-weight': '800',
          'line-height': '1.1'
        },
        'display-2': {
          'font-size': '3rem',
          'font-weight': '700',
          'line-height': '1.2'
        },
        'body-base': {
          'font-size': '1rem',
          'font-weight': '400',
          'line-height': theme.lineHeights.relaxed
        },
      }
      return tokens[name]
    }],
  ],
})
```

**Usage in Vue:**
```vue
<script setup lang="ts">
defineProps<{
  size: 'display-1' | 'display-2' | 'body-base'
}>()
</script>

<template>
  <h1 :class="`text-token-${size}`">
    Custom Token Heading
  </h1>
</template>
```

## CSS Variables with Theme

Bridge JavaScript configuration and CSS variables for runtime theming:

**`uno.config.ts`**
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

**Usage:**
```html
<!-- Automatically reacts to CSS variables -->
<div class="bg-brand-primary text-brand-secondary">
  Themed content
</div>
```

## Dynamic Spacing Tokens

Enforce specific spacing scales using TypeScript functions:

```typescript
export default defineConfig({
  rules: [
    // gap-step-1 = 0.5rem (8px), gap-step-2 = 1rem (16px)
    [/^gap-step-(\d+)$/, ([, step]) => ({
      gap: `${Number(step) * 0.5}rem`,
    })],

    // p-step-4 = 2rem (32px)
    [/^p-step-(\d+)$/, ([, step]) => ({
      padding: `${Number(step) * 0.5}rem`,
    })],
  ],
})
```

## Attributify with Custom Tokens

Combine custom tokens with attributify mode for readable components:

```vue
<template>
  <section p="step-4" border="1 brand-primary">
    <h1 text="token-display-1">
      Custom Token Heading
    </h1>
    <p text="token-body-base brand-secondary">
      This uses our custom typography scale and CSS-variable-linked colors.
    </p>
  </section>
</template>
```

## Custom Variants

Create state-based variants for parent-child relationships:

**`uno.config.ts`**
```typescript
export default defineConfig({
  variants: [
    (matcher) => {
      if (!matcher.startsWith('parent-active:')) return matcher
      return {
        matcher: matcher.slice(14),
        selector: (s) => `.active ${s}`,
      }
    }
  ],
})
```

**Usage:**
```html
<div class="active">
  <span class="parent-active:text-brand-primary">
    I am blue only if parent is active
  </span>
</div>
```

## Advanced: Fluid Typography

Create responsive typography that scales smoothly between breakpoints:

```typescript
export default defineConfig({
  rules: [
    [/^text-fluid-(.+)$/, ([, name]) => {
      const scales: Record<string, any> = {
        'sm': {
          'font-size': 'clamp(0.875rem, 0.8rem + 0.4vw, 1rem)',
        },
        'base': {
          'font-size': 'clamp(1rem, 0.9rem + 0.5vw, 1.25rem)',
        },
        'lg': {
          'font-size': 'clamp(1.25rem, 1.1rem + 0.75vw, 1.875rem)',
        },
        'xl': {
          'font-size': 'clamp(1.5rem, 1.3rem + 1vw, 2.5rem)',
        },
      }
      return scales[name]
    }],
  ],
})
```

## Type-Safe Theme Access

Access theme values inside custom rules with full TypeScript support:

```typescript
export default defineConfig({
  theme: {
    colors: {
      brand: {
        primary: '#007bff',
        secondary: '#6c757d',
      },
    },
  },

  rules: [
    [/^border-brand$/, (_, { theme }) => {
      const color = theme.colors?.brand?.primary
      if (color) {
        return {
          'border-color': color,
          'border-width': '2px'
        }
      }
    }],
  ],
})
```

## Multi-Color Custom Rules

Generate color utilities from a palette:

```typescript
export default defineConfig({
  theme: {
    colors: {
      status: {
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
        info: '#3b82f6',
      },
    },
  },

  rules: [
    // status-bg-success, status-bg-error, etc.
    [/^status-bg-(.+)$/, ([, name], { theme }) => {
      const color = theme.colors?.status?.[name]
      if (color) return { 'background-color': color }
    }],

    // status-text-success, status-text-error, etc.
    [/^status-text-(.+)$/, ([, name], { theme }) => {
      const color = theme.colors?.status?.[name]
      if (color) return { color }
    }],
  ],
})
```

## Preflights for Global Styles

Inject global CSS that runs before utilities:

```typescript
export default defineConfig({
  preflights: [
    {
      getCSS: () => `
        * {
          box-sizing: border-box;
        }

        :root {
          --spacing-unit: 0.25rem;
          --border-radius: 0.375rem;
        }

        body {
          font-family: system-ui, -apple-system, sans-serif;
          line-height: 1.5;
        }
      `
    }
  ],
})
```

## Related

- [Setup Guide](./setup.md) - Configuration and transformers
- [Component Libraries](./component-libraries.md) - Using tokens in library presets
