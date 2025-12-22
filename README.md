# Beautiful Things

> A small [VueJS](https://vuejs.org/) component library which leverages the emerging **Vapor** mode to be as highly performant as possible.

## Design Philosophy

- **Vapor First:** Optimized for Vue 3.6+ Vapor mode, bypassing the Virtual DOM for maximum performance.
- **Type Safety:** 100% TypeScript with first-class support for IDE autocomplete.
- **Semantic Styling:** Built with UnoCSS using **Shortcuts** and **Semantic Aliases**. This ensures that the library's internal design system is decoupled from raw utility classes.
- **Theming via CSS Variables:** Components use CSS variables (prefixed with `bt-`) allowing users to theme the entire library without recompilation.
- **Encapsulated Utilities:** All library styles are namespaced to prevent conflicts with your application's global styles.

## How to Use

### 1. Install

```bash
pnpm add beautiful-things
```

### 2. Configure UnoCSS

To use the library's styles, you must add the `beautiful-things` preset to your `uno.config.ts` and ensure the library's files are scanned.

```typescript
import { defineConfig, presetUno } from 'unocss'
import { presetBeautifulThings } from 'beautiful-things/preset'

export default defineConfig({
  presets: [
    presetUno(),
    presetBeautifulThings(),
  ],
  content: {
    pipeline: {
      include: [
        /\.(vue|svelte|[jt]sx|mdx?|html)($|\?)/,
        /.*\/beautiful-things\/.*\.js/,
      ],
    },
  },
})
```

### 3. Usage

Import components as usual. Since the library is built for Vapor mode, ensure your project supports it.

```vue
<script setup lang="ts">
import { BtTable } from 'beautiful-things'

const data = [
  { id: 1, name: 'Gemini' },
  { id: 2, name: 'Vapor' }
]
</script>

<template>
  <BtTable :data="data" />
</template>
``` 


