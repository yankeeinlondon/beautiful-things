# Unplugin Ecosystem

The **unplugin** collection provides unified build plugins that work across Vite, Webpack, Rollup, and esbuild. These tools eliminate boilerplate, automate imports, and create a "zero-config" developer experience.

## Why Unplugin?

Traditionally, build tool plugins were framework-specific. Unplugin provides a single API that compiles to framework-specific hooks.

**Key Benefits:**

- **Build-tool agnostic** - Write once, run on Vite, Webpack, Rollup, esbuild
- **Zero runtime overhead** - All transformations happen at build time
- **TypeScript integration** - Auto-generates `.d.ts` files for type safety
- **Tree-shakeable** - Unused imports are eliminated in production

## Essential Unplugin Libraries

### unplugin-auto-import

Automatically import Vue APIs, composables, and library functions without manual `import` statements.

**Installation:**

```bash
npm install -D unplugin-auto-import
```

**Configuration (`vite.config.ts`):**

```typescript
import { defineConfig } from 'vite'
import AutoImport from 'unplugin-auto-import/vite'

export default defineConfig({
  plugins: [
    AutoImport({
      imports: [
        'vue',           // ref, computed, watch, etc.
        'vue-router',    // useRouter, useRoute
        '@vueuse/core',  // useMouse, useLocalStorage, etc.
      ],
      dts: 'src/auto-imports.d.ts', // Generate TypeScript declarations
      eslintrc: {
        enabled: true, // Create .eslintrc-auto-import.json
      },
    }),
  ],
})
```

**Before:**

```vue
<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useMouse } from '@vueuse/core'

const count = ref(0)
const router = useRouter()
const { x, y } = useMouse()
</script>
```

**After:**

```vue
<script setup lang="ts">
// Zero imports - everything auto-imported!
const count = ref(0)
const router = useRouter()
const { x, y } = useMouse()
</script>
```

### unplugin-vue-components

Automatically register Vue components from your `src/components` directory and UI libraries.

**Installation:**

```bash
npm install -D unplugin-vue-components
```

**Configuration:**

```typescript
import { defineConfig } from 'vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    Components({
      // Scan src/components for auto-registration
      dirs: ['src/components'],

      // Generate type declarations
      dts: 'src/components.d.ts',

      // Auto-import UI library components
      resolvers: [
        ElementPlusResolver(), // Element Plus
        // AntDesignVueResolver(), // Ant Design Vue
        // VantResolver(), // Vant
      ],
    }),
  ],
})
```

**Usage:**

```vue
<template>
  <!-- BaseButton auto-imported from src/components/BaseButton.vue -->
  <BaseButton />

  <!-- ElButton auto-imported from Element Plus -->
  <ElButton type="primary">Click</ElButton>
</template>

<script setup lang="ts">
// No imports needed!
</script>
```

### unplugin-icons

Treat 150,000+ icons from [Iconify](https://icon-sets.iconify.design/) as Vue components with on-demand loading.

**Installation:**

```bash
npm install -D unplugin-icons
npm install -D @iconify/json  # Full icon collection
```

**Configuration:**

```typescript
import { defineConfig } from 'vite'
import Icons from 'unplugin-icons/vite'
import IconsResolver from 'unplugin-icons/resolver'
import Components from 'unplugin-vue-components/vite'

export default defineConfig({
  plugins: [
    Components({
      resolvers: [
        IconsResolver({
          prefix: 'i', // Use <i-collection-name /> syntax
        }),
      ],
    }),
    Icons({
      autoInstall: true, // Auto-install icon sets
    }),
  ],
})
```

**Usage:**

```vue
<template>
  <!-- Material Design Icons -->
  <i-mdi-account />
  <i-mdi-home />

  <!-- Logos -->
  <i-logos-vue />
  <i-logos-typescript-icon />

  <!-- Heroicons -->
  <i-heroicons-solid-bell />
</template>

<script setup lang="ts">
// No imports - icons are auto-registered components!
</script>
```

**Icon Collections:**

- `mdi-*` - Material Design Icons (7,000+)
- `logos-*` - Brand logos (500+)
- `heroicons-*` - Heroicons (300+)
- `tabler-*` - Tabler Icons (4,000+)

### unplugin-vue-router

File-based routing with full TypeScript support for route names and parameters.

**Installation:**

```bash
npm install -D unplugin-vue-router
```

**Configuration:**

```typescript
import { defineConfig } from 'vite'
import VueRouter from 'unplugin-vue-router/vite'

export default defineConfig({
  plugins: [
    VueRouter({
      routesFolder: 'src/pages', // Default: 'src/pages'
      dts: 'src/typed-router.d.ts',
    }),
  ],
})
```

**File Structure:**

```
src/pages/
├── index.vue          → /
├── about.vue          → /about
├── users/
│   ├── index.vue      → /users
│   └── [id].vue       → /users/:id
└── blog/
    └── [slug].vue     → /blog/:slug
```

**Type-Safe Navigation:**

```typescript
import { useRouter } from 'vue-router/auto'

const router = useRouter()

// TypeScript autocompletes route names and validates params!
router.push({
  name: '/users/[id]',
  params: { id: '123' } // Type-checked!
})

// Error: Missing required param 'id'
router.push({ name: '/users/[id]' })
```

## Combining Unplugins: "Zero-Import" Setup

The ultimate Vue DX combines all unplugins:

**Configuration:**

```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import Icons from 'unplugin-icons/vite'
import IconsResolver from 'unplugin-icons/resolver'
import VueRouter from 'unplugin-vue-router/vite'

export default defineConfig({
  plugins: [
    VueRouter(),
    vue(),
    AutoImport({
      imports: ['vue', 'vue-router', '@vueuse/core'],
      dts: 'src/auto-imports.d.ts',
    }),
    Components({
      resolvers: [IconsResolver({ prefix: 'i' })],
      dts: 'src/components.d.ts',
    }),
    Icons({ autoInstall: true }),
  ],
})
```

**Result - Zero-Import Component:**

```vue
<script setup lang="ts">
// Zero imports needed!
// - ref, computed from unplugin-auto-import
// - useRoute from unplugin-vue-router
// - useMouse from @vueuse/core (via auto-import)

const route = useRoute('/blog/[slug]')
const { x, y } = useMouse()
const count = ref(0)
</script>

<template>
  <!-- BaseHeader from src/components/BaseHeader.vue -->
  <BaseHeader />

  <!-- Icon from unplugin-icons -->
  <i-mdi-home />

  <h1>{{ route.params.slug }}</h1>
  <p>Mouse: {{ x }}, {{ y }}</p>
</template>
```

## Comparison Table

| Plugin | Purpose | Eliminates |
| --- | --- | --- |
| **auto-import** | API imports | `import { ref } from 'vue'` |
| **vue-components** | Component registration | `import Button from './Button.vue'` |
| **icons** | Icon management | Manual SVG imports, large bundles |
| **vue-router** | Route configuration | `routes.ts` files, manual route types |
| **turbo-console** | Enhanced logging | Plain `console.log` (adds file/line info) |

## Best Practices

### DO

- **Generate `.d.ts` files** - Essential for TypeScript editor support
- **Configure ESLint** - Use `eslintrc.enabled: true` in AutoImport to prevent "undefined variable" errors
- **Use prefix for icons** - Prevents naming conflicts with other components
- **Commit generated types** - Check `.d.ts` files into version control for team consistency

### DON'T

- **Don't mix auto-import with manual imports** - Pick one style and stick with it
- **Don't skip type generation** - TypeScript will complain without `.d.ts` files
- **Don't forget to restart dev server** - Changes to unplugin config require restart
- **Don't use unplugins in libraries** - Only use in applications, not shared packages

## TypeScript Integration

Unplugins generate type declarations automatically:

```typescript
// src/auto-imports.d.ts (generated)
declare global {
  const ref: typeof import('vue')['ref']
  const computed: typeof import('vue')['computed']
  const useRouter: typeof import('vue-router')['useRouter']
  // ... etc
}

// src/components.d.ts (generated)
declare module '@vue/runtime-core' {
  export interface GlobalComponents {
    BaseButton: typeof import('./components/BaseButton.vue')['default']
    IMdiHome: typeof import('~icons/mdi/home')['default']
  }
}
```

**Include in `tsconfig.json`:**

```json
{
  "include": [
    "src/**/*.ts",
    "src/**/*.vue",
    "src/auto-imports.d.ts",
    "src/components.d.ts"
  ]
}
```

## Related

- [SKILL.md](./SKILL.md) - Vue.js core concepts
- [Composables](./composables.md) - Auto-import your own composables
- [VueUse](https://vueuse.org/) - Collection of composables to auto-import
