# Vue Vapor Mode

**Vapor Mode** is Vue's experimental compiler-first rendering strategy that eliminates the Virtual DOM for dramatically improved performance and reduced bundle size. Inspired by Solid.js, it compiles templates into fine-grained DOM updates.

## Status (Late 2025)

- **Version:** Vue 3.6 (alpha/experimental)
- **Production Ready:** No - experimental preview only
- **Recommended For:** Performance-critical components, experimentation
- **Compatibility:** Composition API only, no Options API support

## How Vapor Mode Works

Traditional Vue uses a Virtual DOM (VDOM):

1. Component renders → Creates VNode tree
2. Vue diffs new tree vs old tree
3. Applies patches to real DOM

Vapor Mode skips steps 1-2:

1. Template compiles to direct DOM manipulation
2. Reactive changes trigger targeted updates
3. No virtual tree, no diffing, no patching

## Performance Comparison

| Metric | Traditional VDOM | Vapor Mode |
| --- | --- | --- |
| **Rendering Speed** | Fast (optimized) | ~50% faster (direct DOM) |
| **Memory Usage** | Higher (VNode trees) | Extremely low (no virtual objects) |
| **Bundle Size** | ~15-20kb VDOM runtime | Minimal (can drop VDOM entirely) |
| **Update Granularity** | Component-level | Property-level (fine-grained) |

## Enabling Vapor Mode

### Component-Level (Progressive Adoption)

Add the `vapor` attribute to `<script setup>`:

```vue
<script setup vapor>
import { ref } from 'vue/vapor' // Note: vapor-specific import

const count = ref(0)
const increment = () => count.value++
</script>

<template>
  <button @click="increment">Count: {{ count }}</button>
</template>
```

### App-Level (Full Vapor)

Use the `createVaporApp` entry point to eliminate VDOM runtime:

```typescript
import { createVaporApp } from 'vue'
import App from './App.vue'

// This app uses ZERO Virtual DOM
createVaporApp(App).mount('#app')
```

### Vite Configuration

Enable Vapor compilation in your build tool:

```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          // Experimental vapor mode flags
          // Configuration evolving in alpha releases
        }
      }
    })
  ]
})
```

## Known Limitations

### Not Supported

- **Options API** - Vapor Mode requires Composition API / `<script setup>`
- **`getCurrentInstance()`** - Returns `null`, breaking libraries like `vue-i18n`
- **`<Transition>`** - Still being ported to Vapor runtime
- **`<KeepAlive>`** - Not yet available in Vapor
- **`<Suspense>`** - Not yet available in Vapor
- **Custom Directives** - Different API in Vapor for direct DOM access

### Partial Support

- **Third-Party Libraries** - Many libraries rely on VDOM internals and won't work
- **VDOM Interop** - Mixing Vapor + VDOM components requires `vaporInteropPlugin`, which keeps the VDOM runtime (negating bundle size benefits)

## When to Use Vapor Mode

### Good Use Cases

- **High-frequency updates** - Real-time dashboards, charts, animations
- **Large lists** - Thousands of items with frequent changes
- **Performance-critical components** - Game UIs, data grids, visualizations
- **Experimentation** - Learning about compiler-first architectures

### Not Recommended For

- **Production enterprise apps** - Too experimental, limited library support
- **Heavy third-party dependencies** - Many won't work without VDOM
- **Complex routing/state** - Libraries like Pinia work, but router features may have gaps

## Migration Strategy

If you're considering Vapor Mode:

1. **Start small** - Convert isolated, performance-critical components
2. **Measure impact** - Use Chrome DevTools Performance tab to verify gains
3. **Check dependencies** - Ensure critical libraries don't rely on VDOM
4. **Keep VDOM fallback** - Don't go full-Vapor until stable release

## Code Example: Vapor vs Traditional

### Traditional Component

```vue
<script setup lang="ts">
import { ref } from 'vue'

const items = ref(Array.from({ length: 10000 }, (_, i) => i))
const filter = ref('')
</script>

<template>
  <!-- Virtual DOM renders full tree, diffs on every filter change -->
  <div v-for="item in items" :key="item">{{ item }}</div>
</template>
```

### Vapor Component

```vue
<script setup vapor>
import { ref } from 'vue/vapor'

const items = ref(Array.from({ length: 10000 }, (_, i) => i))
const filter = ref('')
</script>

<template>
  <!-- Compiles to direct DOM updates, no VDOM diffing -->
  <div v-for="item in items" :key="item">{{ item }}</div>
</template>
```

The Vapor version bypasses VDOM entirely, resulting in:

- **~50% faster initial render** for large lists
- **~60% less memory** (no VNode tree storage)
- **Instant updates** to individual items (no tree traversal)

## Future Outlook

Vapor Mode is expected to:

- **Stabilize in Vue 3.7+** (timeline TBD)
- **Become the default** for new Vue projects (with VDOM opt-in)
- **Achieve full feature parity** with current Vue capabilities
- **Gain library support** as ecosystem adapts

## Related

- [SKILL.md](./SKILL.md) - Vue.js core concepts
- [Composables](./composables.md) - Work seamlessly in Vapor components
- [Solid.js](https://www.solidjs.com/) - Inspiration for Vapor's architecture
