---
name: vue
description: Expert knowledge for building modern Vue.js applications with Composition API, script setup syntax, TypeScript, Vapor Mode, composables, unplugin ecosystem (auto-import, vue-components, icons, vue-router), and Headless UI for accessible unstyled components
last_updated: 2026-09-23T00:00:00Z
hash: 5e5021e1837dc3a7
---

# Vue.js Development

Modern Vue.js development with Composition API, TypeScript, and the latest tooling ecosystem for building reactive, performant, and maintainable web applications.

## Core Principles

- **Always use Composition API with `<script setup>`** - More concise, better TypeScript inference, superior performance
- **Organize logic by feature, not by type** - Group related reactive state, computed values, and functions together
- **Prefer `ref` for primitives and reassignable values** - Use `reactive` only for complex objects that won't be reassigned
- **Use `defineProps<T>()` for type-safe props** - Leverage TypeScript interfaces instead of runtime validators
- **Leverage composables for reusable logic** - Extract reactive patterns into `use*` functions instead of mixins
- **Enable unplugin auto-imports** - Eliminate boilerplate imports for Vue APIs and components
- **Use Headless UI for accessible components** - Get keyboard navigation, ARIA attributes, and focus management without opinionated styles
- **Prefer Vapor Mode for new components when targeting Vue 3.6 RC** - Use fine-grained DOM updates in new work; keep existing or stable-version components on VDOM unless a measured migration makes sense
- **Always provide slot type definitions** - Use `defineSlots<T>()` for type-safe scoped slots (Vue 3.3+)
- **Emit events with typed payloads** - Define event signatures using `defineEmits<T>()`

## Quick Reference

### Basic Component Structure

```typescript
<script setup lang="ts">
// Props with TypeScript
interface Props {
  title: string
  count?: number
}
const props = withDefaults(defineProps<Props>(), {
  count: 0
})

// Typed events
const emit = defineEmits<{
  (e: 'update', value: string): void
  (e: 'delete', id: number): void
}>()

// Reactive state
const isOpen = ref(false)
const user = reactive({ name: 'Alice', age: 30 })

// Computed values
const displayName = computed(() => user.name.toUpperCase())

// Lifecycle
onMounted(() => console.log('Ready!'))
</script>

<template>
  <button @click="emit('update', 'new value')">
    {{ title }}: {{ count }}
  </button>
</template>
```

### Typed Slots

```typescript
<script setup lang="ts">
const slots = defineSlots<{
  default(): any
  item(props: { data: string; index: number }): any
}>()
</script>

<template>
  <slot name="default" />
  <slot name="item" :data="'Hello'" :index="0" />
</template>
```

## Topics

### Reactivity & State Management

- [Composables](./composables.md) - Reusable reactive logic patterns and best practices
- **Refs vs Reactive** - When to use `ref()` vs `reactive()` (inline above)
- **Watchers** - Use `watch()` for side effects, `watchEffect()` for automatic dependency tracking

### Performance & Optimization

- [Vapor Mode](./vapor-mode.md) - Vue 3.6 RC setup, limitations, interop, and migration guidance

### Build Tools & Developer Experience

- [Unplugin Ecosystem](./unplugin.md) - Auto-imports, component registration, icons, and file-based routing

### UI Components

- [Headless UI](./headless-ui.md) - Accessible, unstyled components with Tailwind CSS integration

## Common Patterns

### Composable Pattern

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

// Usage in component
const { x, y } = useMouse()
```

### Conditional Rendering

```vue
<template>
  <!-- v-if: Conditionally render -->
  <div v-if="isVisible">Shown when true</div>

  <!-- v-show: Toggle display CSS -->
  <div v-show="isVisible">Always in DOM</div>

  <!-- v-for: Loop through arrays -->
  <li v-for="item in items" :key="item.id">{{ item.name }}</li>
</template>
```

### Event Handling

```vue
<template>
  <!-- Method shorthand -->
  <button @click="handleClick">Click</button>

  <!-- Inline with event object -->
  <input @input="text = ($event.target as HTMLInputElement).value">

  <!-- Modifiers -->
  <form @submit.prevent="onSubmit">
    <button type="submit">Submit</button>
  </form>
</template>
```

## Resources

- [Vue.js Official Docs](https://vuejs.org/)
- [Vue TypeScript Guide](https://vuejs.org/guide/typescript/overview.html)
- [Composition API Reference](https://vuejs.org/api/composition-api-setup.html)
- [Headless UI](https://headlessui.com/)
- [Unplugin Ecosystem](https://github.com/unplugin)
- [VueUse - Collection of Composables](https://vueuse.org/)
