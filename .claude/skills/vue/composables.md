# Vue Composables

Composables are the modern replacement for Vue 2 mixins. They allow you to extract and reuse reactive logic across components while maintaining clear ownership and type safety.

## Why Composables?

In the Options API, logic was split by *type* (`data`, `methods`, `computed`). With composables, you organize logic by *feature*, making code more maintainable and reusable.

**Key Benefits:**

- **Clear source** - No mystery about where variables come from (unlike mixins)
- **Type safety** - Full TypeScript support with proper inference
- **Composability** - Combine multiple composables without conflicts
- **Tree-shakeable** - Unused composables are eliminated in production builds

## Basic Pattern

A composable is simply a function that starts with `use` and leverages Vue's reactivity APIs.

```typescript
// composables/useMouse.ts
import { ref, onMounted, onUnmounted } from 'vue'

export function useMouse() {
  const x = ref(0)
  const y = ref(0)

  function update(event: MouseEvent) {
    x.value = event.pageX
    y.value = event.pageY
  }

  onMounted(() => window.addEventListener('mousemove', update))
  onUnmounted(() => window.removeEventListener('mousemove', update))

  return { x, y }
}
```

**Usage:**

```vue
<script setup lang="ts">
import { useMouse } from './composables/useMouse'

const { x, y } = useMouse()
</script>

<template>
  <div>Mouse position: {{ x }}, {{ y }}</div>
</template>
```

## Async Composables

Composables can handle async operations and loading states.

```typescript
// composables/useFetch.ts
import { ref, type Ref } from 'vue'

interface UseFetchReturn<T> {
  data: Ref<T | null>
  error: Ref<Error | null>
  loading: Ref<boolean>
  refetch: () => Promise<void>
}

export function useFetch<T>(url: string): UseFetchReturn<T> {
  const data = ref<T | null>(null)
  const error = ref<Error | null>(null)
  const loading = ref(false)

  async function fetchData() {
    loading.value = true
    error.value = null

    try {
      const response = await fetch(url)
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      data.value = await response.json()
    } catch (err) {
      error.value = err as Error
    } finally {
      loading.value = false
    }
  }

  // Auto-fetch on composable initialization
  fetchData()

  return { data, error, loading, refetch: fetchData }
}
```

**Usage:**

```vue
<script setup lang="ts">
interface User {
  id: number
  name: string
}

const { data: user, loading, error } = useFetch<User>('/api/user')
</script>

<template>
  <div v-if="loading">Loading...</div>
  <div v-else-if="error">Error: {{ error.message }}</div>
  <div v-else>{{ user?.name }}</div>
</template>
```

## Composables with Parameters

Pass reactive refs to composables to create dynamic behavior.

```typescript
// composables/useDebounce.ts
import { ref, watch, type Ref } from 'vue'

export function useDebounce<T>(value: Ref<T>, delay = 300): Ref<T> {
  const debouncedValue = ref(value.value) as Ref<T>
  let timeout: ReturnType<typeof setTimeout>

  watch(value, (newVal) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => {
      debouncedValue.value = newVal
    }, delay)
  })

  return debouncedValue
}
```

**Usage:**

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { useDebounce } from './composables/useDebounce'

const searchQuery = ref('')
const debouncedQuery = useDebounce(searchQuery, 500)

// Watch the debounced value for API calls
watch(debouncedQuery, (query) => {
  console.log('Search for:', query)
})
</script>

<template>
  <input v-model="searchQuery" placeholder="Search...">
</template>
```

## Composables with Lifecycle Control

Allow the caller to control when side effects start.

```typescript
// composables/useInterval.ts
import { ref, onUnmounted, type Ref } from 'vue'

export function useInterval(callback: () => void, interval = 1000) {
  const isActive = ref(false)
  let timerId: ReturnType<typeof setInterval> | null = null

  function start() {
    if (isActive.value) return
    isActive.value = true
    timerId = setInterval(callback, interval)
  }

  function stop() {
    if (!isActive.value) return
    isActive.value = false
    if (timerId) clearInterval(timerId)
  }

  // Auto-cleanup on component unmount
  onUnmounted(stop)

  return { isActive, start, stop }
}
```

**Usage:**

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { useInterval } from './composables/useInterval'

const count = ref(0)
const { isActive, start, stop } = useInterval(() => count.value++, 1000)
</script>

<template>
  <div>Count: {{ count }}</div>
  <button @click="start" :disabled="isActive">Start</button>
  <button @click="stop" :disabled="!isActive">Stop</button>
</template>
```

## Best Practices

### DO

- **Name composables with `use` prefix** - Follows Vue community conventions
- **Return reactive refs, not raw values** - Maintains reactivity chain
- **Handle cleanup in `onUnmounted`** - Remove event listeners, clear timers
- **Accept refs as parameters** - Enables reactive inputs
- **Type all parameters and returns** - Leverage TypeScript for safety

### DON'T

- **Don't call composables conditionally** - Must be called at component setup time
- **Don't use `this`** - Composition API is function-based, not instance-based
- **Don't return unwrapped reactive values** - Return `{ x: ref(0) }` not `{ x: 0 }`
- **Don't mutate parameters** - Treat input refs as read-only unless explicitly designed otherwise

## Integration with VueUse

[VueUse](https://vueuse.org/) provides a collection of 200+ well-tested composables. Instead of writing your own, leverage existing patterns:

```typescript
import { useMouse, useLocalStorage, useEventListener } from '@vueuse/core'

// Mouse tracking
const { x, y } = useMouse()

// Persistent state
const theme = useLocalStorage('theme', 'light')

// Event handling
useEventListener(window, 'resize', () => {
  console.log('Window resized')
})
```

## Related

- [SKILL.md](./SKILL.md) - Vue.js core concepts
- [Vapor Mode](./vapor-mode.md) - Composables work seamlessly with Vapor components
- [Unplugin](./unplugin.md) - Auto-import composables with unplugin-auto-import
