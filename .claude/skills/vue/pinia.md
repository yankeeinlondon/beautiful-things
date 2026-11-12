# Pinia setup stores

Verified 2026-11-11 against Pinia's v3 documentation. Use setup stores here; do not introduce Options stores. Install `createPinia()` on the host app before a component uses a store. Keep reusable library components independent of a mandatory global store.

```ts
// stores/counter.ts
import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const doubled = computed(() => count.value * 2)
  function increment() { count.value++ }
  function $reset() { count.value = 0 }
  return { count, doubled, increment, $reset }
})
```

```vue
<script setup vapor lang="ts">
import { storeToRefs } from 'pinia'
import { useCounterStore } from './stores/counter'

const counter = useCounterStore()
const { count, doubled } = storeToRefs(counter)
const { increment } = counter
</script>

<template>
  <button type="button" @click="increment">{{ count }} / {{ doubled }}</button>
</template>
```

Return store-owned state refs so Pinia can serialize and inspect them; hiding them or returning readonly state breaks integrations. Setup stores implement their own `$reset`. `storeToRefs` preserves state/getter tracking; actions can be destructured directly. Do not return injected Router or other service instances as store state.

Outside setup, call `useCounterStore(pinia)` with the intended instance, especially in guards and SSR. Avoid module-level store creation before installation. Create Pinia per SSR request, hydrate its state before client store usage, and serialize safely for embedding in HTML. Persistence plugins need separate storage/hydration review.

For unit tests use a fresh `setActivePinia(createPinia())`. `createTestingPinia` from `@pinia/testing` stubs actions by default; choose `stubActions: false` when testing their behavior and configure the spy factory for the test runner.

## Vapor assessment

Pinia's store is reactive state rather than a rendering component. Its source uses injection context to resolve Pinia; the component-instance path used for devtools is guarded. This supports native Vapor usage in principle, but test the installed release and any plugins for store resolution, updates, disposal, and SSR isolation. Do not promise VDOM-style devtools association in a Vapor component or assume persistence plugins share core compatibility.

Sources: [setup stores and destructuring](https://pinia.vuejs.org/core-concepts/), [outside component usage](https://pinia.vuejs.org/core-concepts/outside-component-usage.html), [SSR](https://pinia.vuejs.org/ssr/), [testing](https://pinia.vuejs.org/cookbook/testing.html), [store source](https://github.com/vuejs/pinia/blob/v3/packages/pinia/src/store.ts).
