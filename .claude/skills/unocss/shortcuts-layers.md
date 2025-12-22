# Shortcuts & Layers

Organize UnoCSS configurations at scale using shortcuts for reusable patterns and layers for cascade control.

## Shortcuts

Shortcuts are reusable utility combinations that reduce repetition and create semantic abstractions.

### Static Shortcuts

Define fixed utility combinations:

```typescript
export default defineConfig({
  shortcuts: {
    // Button patterns
    'btn': 'px-4 py-2 rounded inline-block cursor-pointer transition-colors font-medium',
    'btn-primary': 'btn bg-blue-500 text-white hover:bg-blue-600',
    'btn-secondary': 'btn bg-gray-500 text-white hover:bg-gray-600',

    // Layout patterns
    'flex-center': 'flex items-center justify-center',
    'flex-between': 'flex items-center justify-between',

    // Card patterns
    'card': 'p-6 rounded-xl border border-gray-200 bg-white shadow-sm',
    'card-hover': 'card hover:shadow-md transition-shadow',
  },
})
```

### Dynamic Shortcuts

Use regex patterns for parameterized shortcuts:

```typescript
export default defineConfig({
  shortcuts: [
    // btn-red, btn-blue, btn-green
    [/^btn-(.*)$/, ([, color]) => `btn bg-${color}-500 text-white hover:bg-${color}-600`],

    // icon-sm, icon-md, icon-lg
    [/^icon-(.*)$/, ([, size]) => {
      const sizes = { sm: 'text-sm', md: 'text-base', lg: 'text-xl' }
      return sizes[size] || 'text-base'
    }],

    // spacing-1, spacing-2, spacing-3
    [/^spacing-(\d+)$/, ([, num]) => `p-${num} m-${num}`],
  ],
})
```

### Nested Shortcuts

Shortcuts can reference other shortcuts:

```typescript
export default defineConfig({
  shortcuts: {
    'btn': 'px-4 py-2 rounded transition-colors',
    'btn-solid': 'btn font-semibold',
    'btn-outline': 'btn border-2 bg-transparent',

    // Reference btn-solid
    'btn-primary': 'btn-solid bg-blue-500 text-white hover:bg-blue-600',
    'btn-danger': 'btn-solid bg-red-500 text-white hover:bg-red-600',
  },
})
```

### Array Syntax

Alternative syntax using arrays:

```typescript
export default defineConfig({
  shortcuts: [
    // [name, utilities]
    ['btn', 'px-4 py-2 rounded'],
    ['flex-center', 'flex items-center justify-center'],

    // Regex patterns
    [/^btn-(.*)$/, ([, c]) => `btn bg-${c}-500`],
  ],
})
```

## When to Use Shortcuts vs. @apply

| Use Case | Recommended Approach | Why |
|----------|---------------------|-----|
| Repeated UI patterns | Shortcuts | Faster, no CSS parsing |
| Component-specific styles | Scoped `<style>` | Vue scoping |
| Design system tokens | Shortcuts | Centralized, easy to update |
| One-off compositions | `@apply` | Keep it close to usage |
| Library components | Shortcuts | Better for consumers |

**Example:**
```typescript
// Good: Shortcuts for design system
shortcuts: {
  'heading-1': 'text-4xl font-bold tracking-tight',
  'heading-2': 'text-3xl font-semibold',
}

// Avoid: @apply for design system (harder to update globally)
// .heading-1 { @apply text-4xl font-bold tracking-tight; }
```

## CSS Layers

Control cascade order explicitly using layers.

### Defining Layers

```typescript
export default defineConfig({
  layers: {
    base: -1,      // Lowest priority
    default: 0,    // Standard utilities
    custom: 1,     // Custom rules
    components: 2, // Component patterns
    utilities: 3,  // High-priority utilities
  },
})
```

### Assigning Rules to Layers

```typescript
export default defineConfig({
  rules: [
    // Assign to 'custom' layer
    [/^text-title$/, () => ({ 'font-size': '2rem' }), { layer: 'custom' }],

    // Assign to 'components' layer
    [/^card-(.*)$/, () => ({ padding: '1rem' }), { layer: 'components' }],
  ],

  shortcuts: [
    // Shortcuts can also specify layers
    ['btn', 'px-4 py-2', { layer: 'components' }],
  ],
})
```

### Importing Specific Layers

Import layers separately in your entry file:

```typescript
// Import specific layers
import 'virtual:uno:base.css'
import 'virtual:uno:components.css'
import 'virtual:uno.css' // All other layers
```

**Use Case:**
```typescript
// Load base styles first, then third-party lib, then utilities
import 'virtual:uno:base.css'
import 'third-party-lib/styles.css'
import 'virtual:uno.css'
```

## Multi-File Configuration

For large projects, split configuration across multiple files.

### Directory Structure

```
project/
├── uno.config.ts
└── theme/
    ├── colors.ts
    ├── typography.ts
    ├── spacing.ts
    └── shortcuts.ts
```

### Color Palette Module

**`theme/colors.ts`**
```typescript
export const brandColors = {
  brand: {
    primary: '#007bff',
    secondary: '#6c757d',
    accent: '#10b981',
  },
  ui: {
    background: '#f8f9fa',
    border: '#dee2e6',
    text: '#212529',
  },
}
```

### Typography Module

**`theme/typography.ts`**
```typescript
import { Preset } from 'unocss'

export const presetMyTypography = (): Preset => ({
  name: 'my-typography-preset',
  rules: [
    ['text-huge', { 'font-size': '5rem', 'line-height': '1' }],
    ['text-display', { 'font-size': '3rem', 'line-height': '1.1' }],
  ],
  shortcuts: {
    'heading-1': 'text-huge font-bold tracking-tighter',
    'heading-2': 'text-display font-semibold tracking-tight',
    'body-text': 'text-base leading-relaxed',
  },
})
```

### Spacing Module

**`theme/spacing.ts`**
```typescript
export const customSpacing = {
  '128': '32rem',
  '144': '36rem',
  '160': '40rem',
}

export const spacingRules = [
  // gap-step-1 = 0.5rem, gap-step-2 = 1rem
  [/^gap-step-(\d+)$/, ([, n]) => ({ gap: `${Number(n) * 0.5}rem` })],
]
```

### Shortcuts Module

**`theme/shortcuts.ts`**
```typescript
export const uiShortcuts = {
  // Buttons
  'btn': 'px-4 py-2 rounded transition-colors font-medium',
  'btn-primary': 'btn bg-brand-primary text-white hover:bg-opacity-90',

  // Cards
  'card': 'p-6 rounded-xl border border-ui-border bg-white shadow-sm',

  // Layout
  'flex-center': 'flex items-center justify-center',
  'flex-between': 'flex items-center justify-between',
  'container-narrow': 'max-w-4xl mx-auto px-4',
}
```

### Main Configuration

**`uno.config.ts`**
```typescript
import { defineConfig, presetWind3, presetAttributify } from 'unocss'
import { presetMyTypography } from './theme/typography'
import { brandColors } from './theme/colors'
import { customSpacing, spacingRules } from './theme/spacing'
import { uiShortcuts } from './theme/shortcuts'

export default defineConfig({
  theme: {
    colors: brandColors,
    spacing: customSpacing,
  },
  presets: [
    presetWind3(),
    presetAttributify(),
    presetMyTypography(),
  ],
  shortcuts: uiShortcuts,
  rules: spacingRules,
})
```

**Benefits:**
- Organized by concern
- Easy to find and update
- Reusable across projects
- Better for team collaboration

## Type-Safe Theme Access

Access theme values in custom rules with TypeScript:

```typescript
export default defineConfig({
  theme: {
    colors: {
      brand: {
        primary: '#007bff',
      },
    },
  },

  rules: [
    // Type-safe theme access
    [/^border-brand$/, (_, { theme }) => {
      const color = theme.colors?.brand?.primary
      if (color) {
        return {
          'border-color': color,
          'border-width': '2px',
        }
      }
    }],
  ],
})
```

## Shortcut Best Practices

1. **Use Semantic Names** - `btn-primary` not `blue-button`
2. **Compose Shortcuts** - Build complex from simple
3. **Document Patterns** - Add comments for complex regex
4. **Keep Shortcuts Flat** - Avoid deep nesting
5. **Test in REPL** - Use `/__unocss/` to verify expansion

**Good:**
```typescript
shortcuts: {
  'btn': 'px-4 py-2 rounded',
  'btn-primary': 'btn bg-blue-500 text-white',
}
```

**Avoid:**
```typescript
shortcuts: {
  'btn-primary': 'px-4 py-2 rounded bg-blue-500 text-white', // Duplicates px-4 py-2
}
```

## Layer Best Practices

1. **Negative Numbers for Base** - `base: -1` for resets
2. **Positive Numbers for Overrides** - Higher = more specific
3. **Document Layer Purpose** - Comment why each layer exists
4. **Use Sparingly** - Most projects only need 2-3 layers
5. **Match CSS @layer Names** - If using native CSS `@layer`

## Example: Complete Design System

**`uno.config.ts`**
```typescript
export default defineConfig({
  layers: {
    base: -1,
    tokens: 0,
    components: 1,
    utilities: 2,
  },

  theme: {
    colors: {
      primary: 'var(--color-primary)',
      secondary: 'var(--color-secondary)',
    },
  },

  shortcuts: {
    // Tokens layer
    'text-title': 'text-3xl font-bold leading-tight',
    'text-body': 'text-base leading-relaxed',

    // Components layer
    'btn': 'px-4 py-2 rounded font-medium transition-colors',
    'btn-primary': 'btn bg-primary text-white',
    'card': 'p-6 rounded-lg border border-gray-200',

    // Utilities layer
    'focus-ring': 'focus:outline-none focus:ring-2 focus:ring-primary',
  },

  preflights: [
    {
      getCSS: () => `
        :root {
          --color-primary: #007bff;
          --color-secondary: #6c757d;
        }
      `,
      layer: 'base',
    },
  ],
})
```

## Related

- [Setup Guide](./setup.md) - Configuration basics
- [Custom Design Tokens](./custom-tokens.md) - Advanced theming
- [Component Libraries](./component-libraries.md) - Using shortcuts in libraries
