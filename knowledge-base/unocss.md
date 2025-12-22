---
name: unocss
description: Comprehensive guide to UnoCSS, the high-performance atomic CSS engine for modern web development
created: 2025-12-22
last_updated: 2025-12-22T00:00:00Z
hash: 4a5762b9c4c6e0b5
tags:
  - unocss
  - css
  - atomic-css
  - tailwind
  - vue
  - typescript
  - vite
---

# UnoCSS

UnoCSS is not a traditional CSS framework like Tailwind CSS; it is a high-performance **Atomic CSS Engine**. Created by Anthony Fu (a core member of the Vue and Vite teams), UnoCSS is designed as the spiritual successor to Windi CSS, focusing on extreme speed and total extensibility.

While traditional utility-first frameworks provide a fixed set of utilities that are purged during build, UnoCSS works in reverse: it has zero built-in rules and uses **Presets** to generate only what you use, as you use it.

## Table of Contents

- [Core Architecture](#core-architecture)
- [Getting Started](#getting-started)
- [Standout Features](#standout-features)
- [Configuration](#configuration)
- [Best Practices for VueJS](#best-practices-for-vuejs)
- [Custom Design Tokens](#custom-design-tokens)
- [Component Library Usage](#component-library-usage)
- [Development Tools](#development-tools)
- [Migrating from Tailwind CSS](#migrating-from-tailwind-css)
- [Advanced Patterns](#advanced-patterns)
- [Resources](#resources)

## Core Architecture

### The Engine vs. The Framework

Traditional utility-first frameworks (like Tailwind) work by scanning your files and purging unused CSS from a large pre-defined set. UnoCSS works in reverse: it has **zero** built-in rules. Instead, it uses **Presets** to generate only what you use, as you use it.

This fundamental difference makes UnoCSS:

- **Ultra-fast**: Up to 5x faster than Tailwind JIT
- **Extensible**: You can create your own utility naming conventions
- **Minimal**: Zero dependencies and the smallest possible CSS output
- **Flexible**: No PostCSS requirement

### Performance Comparison

| Feature | Tailwind CSS | UnoCSS |
| --- | --- | --- |
| **Engine** | PostCSS | Custom Engine (No PostCSS required) |
| **Performance** | Fast (JIT) | Ultra-Fast (Up to 5x faster than Tailwind JIT) |
| **Configuration** | Opinionated | Zero-base (Presets only) |
| **Icons** | Requires extra plugins/SVGs | Built-in via `presetIcons` |
| **Bundle Size** | Small (Purged) | Minimal (Only what is matched) |

## Getting Started

### Installation

For a Vite + Vue project:

```bash
npm i -D unocss @unocss/preset-uno
```

### Vite Configuration

**`vite.config.ts`**

```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'

export default defineConfig({
  plugins: [
    vue(),
    UnoCSS(), // By default it looks for uno.config.ts
  ],
})
```

### Basic UnoCSS Configuration

**`uno.config.ts`**

```typescript
import { defineConfig, presetUno } from 'unocss'

export default defineConfig({
  presets: [
    presetUno(), // Provides Tailwind/Windi compatible utilities
  ],
})
```

### Entry Point Setup

Ensure you import the virtual CSS module in your application entry point:

**`src/main.ts`**

```typescript
import { createApp } from 'vue'
import App from './App.vue'

// 1. Tailwind-compatible reset (crucial for Wind presets)
import '@unocss/reset/tailwind.css'

// 2. The virtual module that generates your CSS
import 'virtual:uno.css'

// 3. Optional: Only enable the Inspector/DevTools in development
if (import.meta.env.DEV) {
  import('virtual:unocss-devtools')
}

createApp(App).mount('#app')
```

**Important**: Without `import 'virtual:uno.css'` in your entry point, the generated styles won't be injected into your application.

## Standout Features

### Attributify Mode

One of UnoCSS's most popular features is **Attributify**, which lets you organize utilities into attributes instead of a single long `class` string. This makes Vue templates significantly more readable.

**Traditional approach:**

```html
<button class="bg-blue-400 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded">
  Button
</button>
```

**Attributify approach:**

```html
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

In Vue, long class strings can make `<template>` blocks messy. Use `border="~ solid blue-500"` instead of `class="border border-solid border-blue-500"`.

### Pure CSS Icons

UnoCSS allows you to use over 100,000 icons from [Iconify](https://iconify.design/) as pure CSS classes. No JavaScript or SVG loading is required at runtime.

```html
<template>
  <div class="i-mdi-alarm text-orange-500" />
  <div class="i-logos-vue text-3xl" />
</template>
```

**Best practices:**
- Use the `i-` prefix
- Load only the icon collections you need
- Since these are just classes, you can dynamically change icons using Vue's `:class` binding without loading heavy SVG libraries

### Dynamic Rules

In UnoCSS, you can define rules using Regular Expressions. This allows you to create your own "mini-design system" with logic.

**`uno.config.ts`**

```typescript
export default defineConfig({
  rules: [
    // Matches 'm-1', 'm-2.5', etc. and converts to margin in rem
    [/^m-([\d.]+)$/, ([, d]) => ({ margin: `${Number(d) * 0.25}rem` })],

    // Custom dynamic colors: custom-bg-hex-121212
    [/^custom-bg-hex-(.+)$/, ([, hex]) => ({ 'background-color': `#${hex}` })],
  ],
})
```

## Configuration

### Production-Ready Configuration

This production-ready configuration incorporates 2025 best practices, including **Preset Wind4** (Tailwind v4 compatibility), advanced transformers, and professional-grade typography/icon handling.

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
  // 1. Core Styles: Using Wind4 for the latest Tailwind-like engine
  presets: [
    presetWind4(),
    presetAttributify(), // Use attributes like bg="blue-500"
    presetIcons({
      scale: 1.2,
      warn: true,
      extraProperties: {
        'display': 'inline-block',
        'vertical-align': 'middle',
      },
    }),
    presetTypography(), // Perfect for markdown/blog content via .prose
    presetWebFonts({
      provider: 'bunny', // Privacy-friendly Google Fonts alternative
      fonts: {
        sans: 'Inter:400,600,700',
        mono: 'Fira Code',
      },
    }),
  ],

  // 2. Transformation Pipeline: Order matters here
  transformers: [
    transformerDirectives(),     // Enables @apply and theme() in CSS
    transformerVariantGroup(),   // Enables hover:(bg-red text-white)
    transformerCompileClass(),   // Opt-in grouping via :uno: text-center...
  ],

  // 3. Design Tokens & Shortcuts
  shortcuts: [
    // Static shortcut
    ['btn', 'px-4 py-1 rounded inline-block bg-teal-600 text-white cursor-pointer hover:bg-teal-700 disabled:cursor-default disabled:bg-gray-600 disabled:opacity-50'],
    // Dynamic shortcut (Example: btn-red, btn-blue)
    [/^btn-(.*)$/, ([, c]) => `bg-${c}-400 text-${c}-100 px-4 py-1 rounded`],
    // Layout helpers
    ['flex-center', 'flex items-center justify-center'],
  ],

  // 4. Custom Theme Overrides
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
    },
  },

  // 5. Build Safety
  safelist: [
    'i-mdi-check', // Force include icons used dynamically
    'i-mdi-error',
  ],
})
```

### Key 2025 Features

- **`transformerVariantGroup`**: You can now write `<div class="hover:(bg-blue-500 text-white border-blue-700)">`. This significantly reduces class string repetition.
- **`presetWebFonts` (Bunny)**: Standardized on Bunny Fonts for better privacy (GDPR compliance) and speed over traditional Google Fonts.
- **`transformerCompileClass`**: For high-performance components, you can use the `:uno:` prefix: `<div class=":uno: flex flex-col items-center p-4">`. At build time, this compiles into a single unique class name (e.g., `.uno-x8k2l`), drastically reducing the final HTML size.
- **`presetIcons` Auto-sizing**: The `extraProperties` setting ensures icons behave like text, aligning perfectly with your typography without manual `mb-1` hacks.

### Organizing Configuration

Avoid putting configuration inside your `vite.config.ts`. A dedicated `uno.config.ts` file at the root of your project ensures that IDE extensions (like the UnoCSS VS Code extension) can parse your settings correctly.

## Best Practices for VueJS

Integrating UnoCSS with VueJS requires a slightly different mindset than traditional Tailwind CSS. Here are essential best practices for a professional Vue/UnoCSS setup:

### 1. Import the Entry Point

Ensure `import 'virtual:uno.css'` is at the top of your `main.ts` or `main.js`. Without this, the generated styles won't be injected into your application.

### 2. The Debugger is Your Friend

Use the **UnoCSS Inspector** at `localhost:5173/__unocss`. It shows exactly which classes are being generated and why others might be ignored.

### 3. Prefer Shortcuts over `@apply`

Instead of using CSS files with `@apply`, define shortcuts in `uno.config.ts`.

**Example:**

```typescript
shortcuts: {
  'btn-primary': 'py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600'
}
```

### 4. Solve Dynamic Class Issues with `safelist`

UnoCSS uses static analysis to find classes. If you generate a class name using string concatenation in Vue (e.g., `:class="'text-' + color"`), UnoCSS won't "see" it and won't generate the CSS.

**The Fix:** If you have dynamic colors or spacing, add those specific classes to the `safelist` in your config, or use the full class name in a lookup object:

```javascript
// Good
const colorMap = { red: 'text-red-500', blue: 'text-blue-500' };
```

**Advanced TypeScript example:**

```vue
<script setup lang="ts">
// Define a map of allowed styles so UnoCSS can see them during build time
const statusStyles: Record<string, string> = {
  success: 'bg-green-500 text-white',
  error: 'bg-red-500 text-white',
  warning: 'bg-yellow-400 text-black',
}

defineProps<{
  type: keyof typeof statusStyles
}>()
</script>

<template>
  <div :class="statusStyles[type]" p-4 rounded>
    <slot />
  </div>
</template>
```

### 5. Efficient Theming with Design Tokens

Don't hardcode hex values. Use the `theme` object in your config to define your brand colors and spacing. This allows you to use classes like `text-brand-primary` and makes global design changes a single-line update.

### 6. Component-Level Scoping vs. Utility First

While UnoCSS is utility-first, Vue is component-based.

**The Balance:**
- Use utilities for layout, spacing, and colors
- Use **Shortcuts** for repeated UI components (buttons, inputs)
- Use **Scoped `<style>` blocks** only for complex animations or third-party library overrides that utilities can't easily reach

### 7. Performance & DX Features

| Feature | Why it matters in Vue |
| --- | --- |
| **Directives** | Use `v-bind` in CSS to link Vue state to UnoCSS variables. |
| **Typography Preset** | Essential for styling CMS content or Markdown in Vue apps. |
| **Web Fonts** | Use `@unocss/preset-web-fonts` to manage fonts without layout shift. |

## Custom Design Tokens

Implementing custom design tokens in UnoCSS is significantly more flexible than in Tailwind. While Tailwind restricts you to a specific `theme` object, UnoCSS allows you to use **Rules** (Regex-based) and **Theme** variables in tandem to create a truly bespoke design system.

### Defining Typography Scales

Instead of just naming things `text-sm` or `text-lg`, create a "Fluid Typography" system or a specific scale (like "Display", "Headline", "Body").

**`uno.config.ts`**

```typescript
import { defineConfig, presetWind3 } from 'unocss'

export default defineConfig({
  presets: [presetWind3()],
  theme: {
    // Custom spacing or font sizes used as constants
    lineHeights: {
      tight: '1.2',
      relaxed: '1.625',
    },
  },
  rules: [
    // Dynamic rule for typography tokens
    // Usage: text-token-display-1, text-token-body-lg
    [/^text-token-(.+)$/, ([, name], { theme }) => {
      const tokens: Record<string, any> = {
        'display-1': { 'font-size': '4rem', 'font-weight': '800', 'line-height': '1.1' },
        'display-2': { 'font-size': '3rem', 'font-weight': '700', 'line-height': '1.2' },
        'body-base': { 'font-size': '1rem', 'font-weight': '400', 'line-height': theme.lineHeights.relaxed },
      }
      return tokens[name]
    }],
  ],
})
```

### Global Design Tokens (CSS Variables)

UnoCSS excels at bridging the gap between JS configuration and CSS variables. You can define tokens in your theme and have them automatically available.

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

In your Vue component, you can now use `bg-brand-primary` and it will automatically react to the CSS variables.

### Dynamic Spacing Tokens

If you want to enforce a specific spacing scale (e.g., multiples of 8px) while still allowing some flexibility, you can use a TypeScript function within a rule.

```typescript
// uno.config.ts
rules: [
  [/^gap-step-(\d+)$/, ([, step]) => ({
    gap: `${Number(step) * 0.5}rem`, // step-1 = 0.5rem (8px), step-2 = 1rem (16px)
  })],
]
```

### Using Tokens in Vue Components

With **Attributify mode** enabled, these custom tokens become very readable.

```vue
<script setup lang="ts">
// type-safe token props
defineProps<{
  size: 'display-1' | 'display-2' | 'body-base'
}>()
</script>

<template>
  <section p="step-4" border="1 brand-primary">
    <h1 :class="`text-token-${size}`">
      Custom Token Heading
    </h1>
    <p text="token-body-base brand-secondary">
      This uses our custom typography scale and CSS-variable-linked colors.
    </p>
  </section>
</template>
```

### Custom Variants for State-Based Tokens

You can also define custom variants. For example, a `parent-active:` variant that triggers when a parent element has an `.active` class.

```typescript
// uno.config.ts
variants: [
  (matcher) => {
    if (!matcher.startsWith('parent-active:')) return matcher
    return {
      matcher: matcher.slice(14),
      selector: (s) => `.active ${s}`,
    }
  }
]
```

**Usage:**

```html
<div class="active">
  <span class="parent-active:text-brand-primary">I am blue only if parent is active</span>
</div>
```

## Component Library Usage

When using UnoCSS for a component library, the goal shifts from **rapid development** (the priority in apps) to **predictability and consumption** (the priority for libraries). If you build a library like you build an app, your consumers may end up with bloated CSS, styling conflicts, or a broken design system.

### Design Philosophy

#### 1. The "Atomic vs. Semantic" Philosophy

In an application, you might use `class="flex pt-4 gap-2"`. In a library, you should favor **Semantic Internal Aliases**.

- **The Problem:** If you change your spacing scale in the library, you don't want to hunt through 50 `.vue` or `.tsx` files to find every `pt-4`.
- **The Solution:** Use **Shortcuts**. Define a design token like `btn-primary` and map it to your UnoCSS utility strings in your configuration.

#### 2. Leverage "Presets" as the Delivery Mechanism

Don't just provide components; provide an **UnoCSS Preset** alongside them.

- **The Setup:** Export a `presetMyLibrary()` function.
- **What it contains:** Your theme (colors, breakpoints, spacing) and your shortcuts.
- **The Benefit:** When a user installs your library, they simply add your preset to their `uno.config.ts`. This ensures their project understands your library's custom classes without needing to ship a massive, pre-compiled CSS file.

#### 3. Handling Utility Conflict: The Prefix

In a component library, **encapsulation is king.** Use a **unique prefix** for your utilities and shortcuts.

- **Example:** Instead of `bg-blue-500`, use `my-lib-bg-blue-500`.

### Key Abstraction Layers

To maintain a clean codebase, organize your UnoCSS logic into these three tiers:

| Layer | Purpose | Example |
| --- | --- | --- |
| **Theme** | The "Source of Truth" for values. | `colors: { primary: '#007bff' }` |
| **Shortcuts** | Component-level abstractions. | `card-wrapper: 'p-4 rounded-lg shadow-md'` |
| **Rules** | Custom regex for unique behaviors. | `[/^m-(\d+)$/, ([, d]) => ({ margin: `${d / 4}rem` })]` |

### Creating a Component Library Preset

Create a production-ready UnoCSS preset for your component library:

```typescript
import { definePreset } from 'unocss'

export interface MyLibOptions {
  /** @default 'my-lib' */
  prefix?: string
}

export const presetMyLib = definePreset((options: MyLibOptions = {}) => {
  const {
    prefix = 'my-lib'
  } = options

  return {
    name: 'unocss-preset-my-lib',

    safelist: [
      new RegExp(`^${prefix}-btn-(sm|md|lg)$`),
      ...Array.from({ length: 5 }, (_, i) => `${prefix}-p-${i + 1}`),
    ],

    // 1. Theme: The "Variables" layer
    theme: {
      colors: {
        primary: `var(--${prefix}-primary, #3b82f6)`,
        secondary: `var(--${prefix}-secondary, #64748b)`,
      },
    },

    // 2. Shortcuts: The "Component" layer
    shortcuts: [
      {
        [`${prefix}-btn`]: 'inline-flex items-center justify-center px-4 py-2 rounded-md transition-colors font-medium',
        [`${prefix}-btn-primary`]: `${prefix}-btn bg-primary text-white hover:bg-opacity-90`,
        [`${prefix}-card`]: 'p-6 rounded-xl border border-gray-200 bg-white shadow-sm',
      },
    ],

    // 3. Rules: Custom behavior
    rules: [
      [`${prefix}-glass`, {
        'backdrop-filter': 'blur(8px)',
        'background': 'rgba(255, 255, 255, 0.1)',
      }],
    ],

    // 4. Layers: Ensure library styles don't override user styles
    layers: {
      [prefix]: -1,
    }
  }
})
```

### Content Pipeline Configuration

By default, UnoCSS only scans files in the user's project, not `node_modules`. Users need to configure the content pipeline:

```typescript
// uno.config.ts (User Project)
import { defineConfig } from 'unocss'

export default defineConfig({
  content: {
    pipeline: {
      include: [
        /\.(vue|svelte|[jt]sx|mdx?|html)($|\?)/,
        /.*\/my-component-lib\/.*\.js/,  // Add your library here
      ],
    },
  },
})
```

### CSS Variable Theming

Instead of hardcoding colors into utilities, use UnoCSS to generate **CSS Variables** for easy theming:

```typescript
// inside presetMyLib
return {
  theme: {
    colors: {
      brand: `var(--${prefix}-brand)`,
      surface: `var(--${prefix}-surface)`,
    }
  },
  preflights: [
    {
      getCSS: () => `
        :root {
          --${prefix}-brand: #3b82f6;
          --${prefix}-surface: #ffffff;
        }

        /* Dark mode provider */
        [data-theme='dark'], .dark {
          --${prefix}-brand: #60a5fa;
          --${prefix}-surface: #1a1a1a;
        }
      `
    }
  ]
}
```

### Architecture Summary

| Feature | Application Approach | Library Approach |
| --- | --- | --- |
| **Class Names** | Raw utilities (`flex p-4`) | Prefixed Shortcuts (`ui-card`) |
| **Config** | Local `uno.config.ts` | Exported `presetMyLib()` |
| **Scanning** | `src/**` | `content.pipeline` including `node_modules` |
| **Colors** | Hardcoded Hex/Tailwind defaults | CSS Variables (`var(--primary)`) |

## Development Tools

### The UnoCSS Inspector

The **UnoCSS Inspector** is one of UnoCSS's killer features. Because UnoCSS is an on-demand engine, the final CSS doesn't exist until you type a class. The Inspector gives you a dedicated web interface to see exactly what is being generated and why.

#### How to Access

If you are using the Vite plugin (`unocss/vite`), the Inspector is built-in and enabled by default in development mode:

1. Start your Vite dev server: `npm run dev`
2. Navigate to: `http://localhost:5173/__unocss/`

#### Key Capabilities

**The "Overview" (Virtual CSS)**: Shows the entire generated CSS bundle in real-time.

**Module Inspection**: Click on any file in your project to see:
- **Included Classes:** Every string UnoCSS extracted from that file
- **Generated CSS:** Only the CSS rules that apply to that specific file
- **Matched vs. Unmatched:** Highlights which strings successfully triggered a rule and which were ignored

**The REPL (Interactive Playground)**: Type any class name and instantly see the CSS output based on your local `uno.config.ts`.

**Analyzer**: Provides a report on your CSS health:
- **Utilities usage count:** How many times each class is used
- **Total bundle size:** The estimated weight of your atomic CSS

#### DevTools Overlay

To enable live editing in the browser:

```typescript
import 'virtual:uno.css'

if (import.meta.env.DEV) {
  import('virtual:unocss-devtools')
}
```

This starts a `MutationObserver` in your browser. When you manually add a class in Chrome/Firefox DevTools, UnoCSS will catch it, generate the CSS on the fly, and inject it into the page.

#### Troubleshooting

If the Inspector isn't showing up:
- **Check Vite Plugin:** Ensure `UnoCSS()` is included in your `vite.config.ts`
- **Virtual Module:** Ensure `import 'virtual:uno.css'` is in your entry file
- **Production:** The Inspector is disabled by default in production builds

### Interactive Playground

The [UnoCSS Playground](https://unocss.dev/play/) is the best place to test regex rules and presets without installing anything. It includes a built-in Inspector and Config editor.

#### Starter Templates

- **[StackBlitz: Vue + UnoCSS + Vite](https://stackblitz.com/edit/unocss-unocss-rmsap3y2?file=vite.config.ts,uno.config.ts)**: A live, editable environment with the core presets already configured.
- **[Vitesse (The "Gold Standard" Template)](https://github.com/antfu/vitesse)**: Created by Anthony Fu, this is a highly opinionated, production-ready Vue starter that uses UnoCSS, File-based routing, and I18n.
- **Quick Start:** `npx degit antfu/vitesse my-unocss-app`

## Migrating from Tailwind CSS

Migrating from Tailwind CSS to UnoCSS is relatively straightforward because UnoCSS provides a **Tailwind compatibility preset**. In most cases, your existing classes will work immediately without any changes.

### Installation & Setup

```bash
# Remove Tailwind
npm uninstall tailwindcss postcss autoprefixer

# Install UnoCSS and the Tailwind-compatible preset
npm i -D unocss @unocss/preset-wind3
```

> **Note:** As of late 2024/2025, `preset-uno` has been renamed to **`preset-wind3`** (for Tailwind v3 compatibility) or **`preset-wind4`** (for Tailwind v4 compatibility).

### Converting Configuration

**From Tailwind:**

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: '#3b82f6',
      },
      screens: {
        '3xl': '1920px',
      }
    }
  }
}
```

**To UnoCSS:**

```typescript
// uno.config.ts
import { defineConfig, presetWind3 } from 'unocss'

export default defineConfig({
  presets: [
    presetWind3(), // Automatically handles Tailwind v3 syntax
  ],
  theme: {
    colors: {
      brand: '#3b82f6', // In Uno, everything is 'extended' by default
    },
    breakpoints: {
      '3xl': '1920px',
    },
  }
})
```

### Handling `@apply` Directives

By default, UnoCSS does **not** support `@apply` inside `<style>` blocks. You must enable the **Directives Transformer**.

```typescript
import { transformerDirectives, defineConfig } from 'unocss'

export default defineConfig({
  transformers: [
    transformerDirectives(),
  ],
})
```

**In your Vue component:**

```vue
<style scoped>
.btn-primary {
  @apply bg-brand text-white px-4 py-2 rounded-lg hover:bg-blue-600;
}
</style>
```

### Replacing Plugins with Shortcuts

Tailwind uses a JS-based plugin API for complex components. In UnoCSS, you typically replace these with **Shortcuts**, which are much faster and more readable.

**Tailwind Plugin:**

```javascript
plugins: [
  function({ addComponents }) {
    addComponents({
      '.card': { padding: '1rem', borderRadius: '0.5rem', border: '1px solid gray' }
    })
  }
]
```

**UnoCSS Shortcut:**

```typescript
shortcuts: {
  'card': 'p-4 rounded-lg border border-gray-300',
  'btn': 'px-4 py-2 font-semibold rounded',
  'btn-primary': 'btn bg-blue-500 text-white',
}
```

### Migration Differences

| Feature | Tailwind Migration Strategy |
| --- | --- |
| **`@tailwind base`** | Replace with `@unocss/reset/tailwind.css` in your `main.ts`. |
| **Purging** | Delete the `content` array from your config; UnoCSS scans all files by default. |
| **Arbitrary Values** | `bg-[#121212]` works the same, but Uno handles them faster. |
| **Group-Hover** | Works out of the box with `preset-wind3`. |

### Final Entry Point

```typescript
import { createApp } from 'vue'
import App from './App.vue'

// Import the CSS Reset (Tailwind flavor)
import '@unocss/reset/tailwind.css'
// Import the generated UnoCSS virtual module
import 'virtual:uno.css'

createApp(App).mount('#app')
```

## Advanced Patterns

### Organizing with CSS Layers

By default, UnoCSS generates CSS in a specific order. However, you can explicitly define layers to control the cascade.

**`uno.config.ts`**

```typescript
export default defineConfig({
  layers: {
    base: -1,
    default: 1,
    custom: 2,
    dashboard: 3,
  },
  rules: [
    // This rule is forced into the 'custom' layer
    [/^text-title$/, () => ({ 'font-size': '2rem' }), { layer: 'custom' }],
  ],
})
```

In your `main.ts`, you can import layers separately:

```typescript
import 'virtual:uno:base.css'
import 'virtual:uno:custom.css'
import 'virtual:uno.css' // all other layers
```

### Multi-File Configuration

For large monorepos or complex Vue apps, move your logic into dedicated files by creating **Custom Presets**.

**`theme/typography.ts`**

```typescript
import { Preset } from 'unocss'

export const presetMyTypography = (): Preset => {
  return {
    name: 'my-typography-preset',
    rules: [
      ['text-huge', { 'font-size': '5rem', 'line-height': '1' }],
    ],
    shortcuts: {
      'h1': 'text-huge font-bold tracking-tighter',
    }
  }
}
```

**`theme/colors.ts`**

```typescript
export const myColors = {
  brand: {
    primary: '#007bff',
    secondary: '#6c757d',
  },
  ui: {
    background: '#f8f9fa',
    border: '#dee2e6',
  }
}
```

**`uno.config.ts`**

```typescript
import { defineConfig, presetWind3, presetAttributify } from 'unocss'
import { presetMyTypography } from './theme/typography'
import { myColors } from './theme/colors'

export default defineConfig({
  theme: {
    colors: myColors,
  },
  presets: [
    presetWind3(),
    presetAttributify(),
    presetMyTypography(),
  ],
})
```

### Type-Safe Theme Access

When writing custom rules in TypeScript, you can pull values directly from your theme to ensure consistency.

```typescript
rules: [
  [/^border-brand$/, (_, { theme }) => {
    // theme is fully typed based on your config
    const color = theme.colors?.brand?.primary
    if (color) return { 'border-color': color, 'border-width': '2px' }
  }]
]
```

### TypeScript Types for Attributify

If you use `presetAttributify` in a Vue project, TypeScript might complain about unknown attributes on HTML elements. Add this to a `.d.ts` file:

```typescript
// shims-unocss.d.ts
import type { AttributifyAttributes } from '@unocss/preset-attributify'

declare module '@vue/runtime-dom' {
  interface HTMLAttributes extends AttributifyAttributes {}
}
```

## Resources

### Official Documentation

- [UnoCSS Documentation](https://unocss.dev/)
- [UnoCSS GitHub Repository](https://github.com/unocss/unocss)

### Templates & Starters

- [UnoCSS Playground](https://unocss.dev/play/)
- [Vitesse - Official Vue Starter](https://github.com/antfu/vitesse)
- [StackBlitz: Vue + UnoCSS](https://stackblitz.com/edit/unocss-unocss-rmsap3y2)

### Community

- [Iconify](https://iconify.design/) - Icon collections for UnoCSS
- [Bunny Fonts](https://fonts.bunny.net/) - Privacy-friendly font provider

### Key Takeaways

- **Engine vs Framework:** UnoCSS is a generator, not a library
- **Performance:** It skips the PostCSS bottleneck for near-instant HMR
- **Extensibility:** Use Regex rules and Shortcuts to build your own DSL
- **Tooling:** Use the Inspector and DevTools plugin to see the "invisible" CSS
- **Scalability:** Organize via Layers and Custom Presets
