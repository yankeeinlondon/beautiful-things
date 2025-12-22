---
name: vue
description: Comprehensive guide to modern Vue.js development with Composition API, TypeScript, and advanced patterns
created: 2025-12-22
last_updated: 2025-12-22T00:00:00Z
hash: 99baa515dd7d9858
tags:
  - vue
  - typescript
  - composition-api
  - vapor-mode
  - headless-ui
  - unplugin
---

# Vue.js: Modern Development Guide

Vue.js has evolved into a sophisticated framework centered on the **Composition API** and TypeScript-first development. This guide covers everything from core reactivity concepts to cutting-edge features like Vapor Mode and the unplugin ecosystem.

## Table of Contents

1. [Foundation: The Composition API Paradigm](#foundation-the-composition-api-paradigm)
2. [Reactivity System](#reactivity-system)
3. [Component Architecture](#component-architecture)
4. [Composables: Reusable Logic](#composables-reusable-logic)
5. [Headless UI for Accessible Components](#headless-ui-for-accessible-components)
6. [The Unplugin Ecosystem](#the-unplugin-ecosystem)
7. [Vapor Mode: The Future of Vue](#vapor-mode-the-future-of-vue)
8. [Best Practices and Patterns](#best-practices-and-patterns)
9. [Quick Reference](#quick-reference)

## Foundation: The Composition API Paradigm

Modern Vue development centers on the **Composition API** and the `<script setup>` syntax, which provide a more functional approach to building components with first-class TypeScript support.

### The Core Shift from Options API

In the old Options API, logic was split by *type* (`data`, `methods`, `computed`). In the **Composition API**, logic is organized by *feature*. This makes code more reusable through **Composables** (functions that encapsulate reactive logic).

### Why `<script setup>`?

The `<script setup>` block is a compile-time transform and the recommended way to use the Composition API because:

- **Less Boilerplate:** No need to export an object or manually return variables to the template
- **Better TS Inference:** Types are inferred more cleanly without the `defineComponent` wrapper
- **Better Performance:** Templates are compiled into functions in the same scope, reducing proxy overhead

### API Comparison

| Feature | Options API | Composition API (`<script setup>`) |
| --- | --- | --- |
| **Logic Organization** | By Option Type (`data`, `methods`) | By Logical Feature |
| **Code Sharing** | Mixins (unclear source) | Composables (clear source/typing) |
| **TypeScript** | Decent (via `defineComponent`) | Native/First-class |
| **Boilerplate** | High | Minimal |
| **"This" keyword** | Required | Not used |

## Reactivity System

Vue's reactivity system provides two primary ways to declare state in TypeScript:

### `ref` vs `reactive`

```typescript
<script setup lang="ts">
import { ref, reactive } from 'vue'

// 1. ref: Best for primitives (string, number, boolean) or reassigned objects
// Access via .value in script, but unwrapped in template
const count = ref<number>(0)

// 2. reactive: Best for complex objects/collections
// Note: You cannot reassign the whole object, only its properties
interface User {
  name: string
  age: number
}
const user = reactive<User>({
  name: 'Alice',
  age: 30
})
</script>

<template>
  <button @click="count++">{{ count }}</button>
  <p>{{ user.name }}</p>
</template>
```

**Key differences:**

- **`ref`**: Works with primitives, can be reassigned entirely, requires `.value` access in script
- **`reactive`**: For objects/arrays, cannot reassign root object, direct property access

### Lifecycle and Watchers

Lifecycle hooks are now imported functions rather than component options:

```typescript
<script setup lang="ts">
import { onMounted, watch, ref } from 'vue'

const search = ref('')

// Watcher
watch(search, (newVal, oldVal) => {
  console.log(`Searching for: ${newVal}`)
})

// Lifecycle
onMounted(() => {
  console.log('Component is ready!')
})
</script>
```

## Component Architecture

### Defining Props

In `<script setup>`, use the `defineProps` macro (no import needed):

#### Type-based Declaration (Recommended)

This allows you to define props using pure TypeScript interfaces:

```typescript
<script setup lang="ts">
interface Props {
  title: string
  count?: number // Optional prop
}

// Simple declaration
const props = defineProps<Props>()

// With default values using withDefaults
const propsWithDefaults = withDefaults(defineProps<Props>(), {
  count: 10
})
</script>
```

### Emitting Events

Use the `defineEmits` macro to type-check events:

```typescript
<script setup lang="ts">
// Define events and their payload types
const emit = defineEmits<{
  (e: 'change', id: number): void
  (e: 'update', value: string): void
}>()

const handleClick = () => {
  emit('change', 123)
}
</script>
```

### Configuring Slots

Slots allow you to pass HTML or other components into a child. In Vue 3.3+, use `defineSlots` for full type safety:

```typescript
<script setup lang="ts">
// ChildComponent.vue
const slots = defineSlots<{
  // 'default' slot with no props
  default(): any
  // 'item' slot that provides a 'data' prop of type T
  item(props: { data: string; index: number }): any
}>()
</script>

<template>
  <header>
    <slot name="default" />
  </header>
  <ul>
    <slot name="item" :data="'Hello'" :index="0" />
  </ul>
</template>
```

## Composables: Reusable Logic

Composables are the modern alternative to Mixins, allowing you to extract reactive logic into standalone functions.

### Example: `useMouse` Composable

A classic pattern for tracking mouse position across different components:

```javascript
// composables/useMouse.js
import { ref, onMounted, onUnmounted } from 'vue'

export function useMouse() {
  const x = ref(0)
  const y = ref(0)

  function update(event) {
    x.value = event.pageX
    y.value = event.pageY
  }

  onMounted(() => window.addEventListener('mousemove', update))
  onUnmounted(() => window.removeEventListener('mousemove', update))

  return { x, y }
}
```

**Usage in a component:**

```vue
<script setup>
import { useMouse } from './composables/useMouse'
const { x, y } = useMouse()
</script>

<template>Mouse position: {{ x }}, {{ y }}</template>
```

### Composable Best Practices

- Return reactive values (`ref` or `reactive` objects)
- Handle lifecycle cleanup in the composable itself
- Use clear, descriptive function names (prefix with `use`)
- Keep composables focused on a single concern

## Headless UI for Accessible Components

**Headless UI** is a library from Tailwind Labs that provides completely unstyled, accessible UI components. Unlike traditional libraries like Vuetify or Bootstrap, it doesn't ship with any CSS—it handles the "hard parts" of UI (keyboard navigation, ARIA attributes, focus management) while leaving styling entirely to you.

### Core Concepts

Headless UI components rely on these key patterns:

- **Renderless Components:** Provide logic and state but let you define the HTML structure
- **Slot Props:** Expose internal state (like `open`, `active`, `selected`) through Vue slots for conditional styling
- **Transitions:** Includes specialized transition components that coordinate with CSS classes

### Installation

```bash
npm install @headlessui/vue
```

In TypeScript projects, Headless UI provides excellent type definitions out of the box—no `@types` packages needed.

### Example: Dropdown Menu

One of the most common use cases, showing how to use `v-slot` to access the `active` state:

```vue
<template>
  <div class="fixed top-16 w-56 text-right">
    <Menu as="div" class="relative inline-block text-left">
      <MenuButton
        class="inline-flex w-full justify-center rounded-md bg-black/20 px-4 py-2 text-sm font-medium text-white hover:bg-black/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75"
      >
        Options
      </MenuButton>

      <transition
        enter-active-class="transition duration-100 ease-out"
        enter-from-class="transform scale-95 opacity-0"
        enter-to-class="transform scale-100 opacity-100"
        leave-active-class="transition duration-75 ease-in"
        leave-from-class="transform scale-100 opacity-100"
        leave-to-class="transform scale-95 opacity-0"
      >
        <MenuItems
          class="absolute right-0 mt-2 w-56 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none"
        >
          <div class="px-1 py-1">
            <MenuItem v-slot="{ active }">
              <button
                :class="[
                  active ? 'bg-blue-500 text-white' : 'text-gray-900',
                  'group flex w-full items-center rounded-md px-2 py-2 text-sm',
                ]"
              >
                Edit
              </button>
            </MenuItem>
          </div>
        </MenuItems>
      </transition>
    </Menu>
  </div>
</template>

<script setup lang="ts">
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue'
</script>
```

### Example: Type-Safe Combobox

The `Combobox` component for autocomplete with typed data filtering:

```vue
<template>
  <Combobox v-model="selectedPerson">
    <div class="relative mt-1">
      <div class="relative w-full cursor-default overflow-hidden rounded-lg bg-white text-left shadow-md">
        <ComboboxInput
          class="w-full border-none py-2 pl-3 pr-10 text-sm leading-5 text-gray-900 focus:ring-0"
          :displayValue="(person) => (person as Person).name"
          @change="query = $event.target.value"
        />
      </div>
      <ComboboxOptions class="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm">
        <ComboboxOption
          v-for="person in filteredPeople"
          :key="person.id"
          :value="person"
          v-slot="{ selected, active }"
        >
          <li :class="['px-4 py-2', active ? 'bg-blue-600 text-white' : 'text-gray-900']">
            {{ person.name }}
            <span v-if="selected" class="ml-2">✓</span>
          </li>
        </ComboboxOption>
      </ComboboxOptions>
    </div>
  </Combobox>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Combobox, ComboboxInput, ComboboxOptions, ComboboxOption } from '@headlessui/vue'

interface Person {
  id: number
  name: string
}

const people: Person[] = [
  { id: 1, name: 'Wade Cooper' },
  { id: 2, name: 'Arlene Mccoy' },
  { id: 3, name: 'Devon Webb' },
]

const selectedPerson = ref<Person>(people[0])
const query = ref('')

const filteredPeople = computed(() =>
  query.value === ''
    ? people
    : people.filter((person) =>
        person.name.toLowerCase().includes(query.value.toLowerCase())
      )
)
</script>
```

### Example: Dialog (Modal)

The `Dialog` component handles scroll locking and screen reader accessibility:

```vue
<template>
  <TransitionRoot :show="isOpen" as="template">
    <Dialog as="div" @close="setIsOpen(false)" class="relative z-10">

      <TransitionChild
        as="template"
        enter="duration-300 ease-out"
        enter-from="opacity-0"
        enter-to="opacity-100"
        leave="duration-200 ease-in"
        leave-from="opacity-100"
        leave-to="opacity-0"
      >
        <div class="fixed inset-0 bg-black/25" />
      </TransitionChild>

      <div class="fixed inset-0 overflow-y-auto">
        <div class="flex min-h-full items-center justify-center p-4">
          <TransitionChild
            as="template"
            enter="duration-300 ease-out"
            enter-from="opacity-0 scale-95"
            enter-to="opacity-100 scale-100"
            leave="duration-200 ease-in"
            leave-from="opacity-100 scale-100"
            leave-to="opacity-0 scale-95"
          >
            <DialogPanel class="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
              <DialogTitle as="h3" class="text-lg font-medium leading-6 text-gray-900">
                Payment Successful
              </DialogTitle>

              <div class="mt-2">
                <p class="text-sm text-gray-500">
                  Your order has been processed. We've sent a confirmation email.
                </p>
              </div>

              <div class="mt-4">
                <button
                  type="button"
                  class="inline-flex justify-center rounded-md border border-transparent bg-blue-100 px-4 py-2 text-sm font-medium text-blue-900 hover:bg-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  @click="setIsOpen(false)"
                >
                  Got it, thanks!
                </button>
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </div>
    </Dialog>
  </TransitionRoot>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  TransitionRoot,
  TransitionChild,
  Dialog,
  DialogPanel,
  DialogTitle,
} from '@headlessui/vue'

const isOpen = ref<boolean>(false)

function setIsOpen(value: boolean): void {
  isOpen.value = value
}
</script>
```

### Example: Tab Navigation

The `Tab` component handles arrow-key navigation and ARIA roles:

```vue
<template>
  <div class="w-full max-w-md px-2 py-16 sm:px-0">
    <TabGroup>
      <TabList class="flex space-x-1 rounded-xl bg-blue-900/20 p-1">
        <Tab
          v-for="category in Object.keys(categories)"
          as="template"
          :key="category"
          v-slot="{ selected }"
        >
          <button
            :class="[
              'w-full rounded-lg py-2.5 text-sm font-medium leading-5',
              'ring-white/60 ring-offset-2 ring-offset-blue-400 focus:outline-none focus:ring-2',
              selected
                ? 'bg-white text-blue-700 shadow'
                : 'text-blue-100 hover:bg-white/[0.12] hover:text-white',
            ]"
          >
            {{ category }}
          </button>
        </Tab>
      </TabList>

      <TabPanels class="mt-2">
        <TabPanel
          v-for="(posts, idx) in Object.values(categories)"
          :key="idx"
          :class="[
            'rounded-xl bg-white p-3',
            'ring-white/60 ring-offset-2 ring-offset-blue-400 focus:outline-none focus:ring-2',
          ]"
        >
          <ul>
            <li v-for="post in posts" :key="post.id" class="relative rounded-md p-3 hover:bg-gray-100">
              <h3 class="text-sm font-medium leading-5">{{ post.title }}</h3>
              <ul class="mt-1 flex space-x-1 text-xs font-normal leading-4 text-gray-500">
                <li>{{ post.date }}</li>
                <li>&middot;</li>
                <li>{{ post.commentCount }} comments</li>
              </ul>
            </li>
          </ul>
        </TabPanel>
      </TabPanels>
    </TabGroup>
  </div>
</template>

<script setup lang="ts">
import { TabGroup, TabList, Tab, TabPanels, TabPanel } from '@headlessui/vue'

interface Post {
  id: number
  title: string
  date: string
  commentCount: number
}

interface Categories {
  [key: string]: Post[]
}

const categories: Categories = {
  Recent: [
    { id: 1, title: 'Does drinking coffee make you smarter?', date: '5h ago', commentCount: 5 },
    { id: 2, title: 'So you want to learn Vue 3?', date: '2d ago', commentCount: 3 },
  ],
  Popular: [
    { id: 1, title: 'Tailwind vs Bootstrap', date: 'Jan 12', commentCount: 19 },
  ],
  Trending: [
    { id: 1, title: 'The future of Headless UI', date: '2d ago', commentCount: 9 },
  ],
}
</script>
```

### Headless UI Comparison

| Feature | Headless UI | Traditional (e.g., Vuetify) |
| --- | --- | --- |
| **Styling** | 100% Custom (usually Tailwind) | Built-in (CSS overrides needed) |
| **Bundle Size** | Very Small (Tree-shakeable) | Larger (Ships with many styles) |
| **Accessibility** | Best-in-class out of the box | Good, but hard to customize |
| **Markup** | You control every tag | Library dictates the DOM |

### Headless UI Best Practices

1. **Use the `as` prop:** Most components accept an `as` prop (e.g., `<Disclosure as="nav">`). Use this to ensure your HTML remains semantic
2. **Combine with `@headlessui/tailwindcss`:** This official plugin allows you to style based on component state using modifiers like `ui-open:rotate-180`
3. **Fragment Root:** If you don't want a wrapper `div` around your menu items, use `as="template"` on the parent component
4. **Transparency:** Always pass `$attrs` or use `v-bind="$attrs"` if you wrap Headless UI components to ensure events like `@close` still bubble up correctly
5. **Portals:** The `Dialog` component uses a Portal by default to render at the end of `<body>`, preventing `z-index` or `overflow: hidden` issues

## The Unplugin Ecosystem

The **unplugin** ecosystem is a collection of unified build-tool plugins designed to work across Vite, Webpack, Rollup, and Esbuild with a single codebase. In the Vue community, these libraries have become the gold standard for creating a "Zero-Config" developer experience.

### Why "Unplugin"?

Traditionally, if you wrote a plugin for Vite, it wouldn't work for Webpack users. `unplugin` provides a high-level API that maps to the specific hooks of various bundlers.

**Key Benefits:**

- **Framework Agnostic:** While widely used in Vue, they work with React, Svelte, etc.
- **Type Safety:** Most generate `.d.ts` files automatically for TypeScript
- **Performance:** They transform code at build-time, meaning zero runtime overhead

### unplugin-auto-import

The most impactful plugin—allows you to use Vue APIs (like `ref`, `computed`) or 3rd-party hooks without manual import statements.

**Configuration (`vite.config.ts`):**

```typescript
import AutoImport from 'unplugin-auto-import/vite'

export default defineConfig({
  plugins: [
    AutoImport({
      imports: ['vue', 'vue-router', '@vueuse/core'],
      dts: 'src/auto-imports.d.ts', // Generates TypeScript declarations
    }),
  ],
})
```

**Result in `Component.vue`:**

```vue
<script setup lang="ts">
// No need to import { ref } from 'vue'
const count = ref(0)
</script>
```

### unplugin-vue-components

Similar to auto-import, but specifically for **Vue components**. Scans your `src/components` folder and automatically registers them. Includes "resolvers" for popular UI libraries like Element Plus or Ant Design.

**Configuration:**

```typescript
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    Components({
      resolvers: [ElementPlusResolver()],
      dts: true,
    }),
  ],
})
```

### unplugin-icons

Treats thousands of icons (from Iconify) as on-demand Vue components. When combined with `unplugin-vue-components`, you can use icons without importing them.

**Usage in Template:**

```vue
<template>
  <i-mdi-account />
  <i-logos-vue />
</template>
```

### unplugin-vue-router

Provides **File-based Routing** (like Nuxt) for standard Vue projects with **Full Type Safety** for your routes.

**Example: Navigating with Type Safety**

```typescript
import { useRouter } from 'vue-router/auto'

const router = useRouter()

// TypeScript will autocomplete 'name' and validate 'params'
router.push({
  name: '/users/[id]',
  params: { id: '123' }
})
```

### Unplugin Comparison

| Plugin | Primary Purpose | Best For... |
| --- | --- | --- |
| **auto-import** | JS/TS APIs | `ref`, `computed`, `useMouse`, custom hooks |
| **vue-components** | UI Components | Local `.vue` files, Element Plus, Vuetify |
| **icons** | SVGs/Icons | Managing 10k+ icons without bundle bloat |
| **vue-router** | Routing | Removing manual `routes.ts` configurations |
| **turbo-console** | Debugging | Enhancing `console.log` with file/line references |

### "Zero-Import" Setup Example

The ultimate Vue setup combines these plugins:

```vue
<script setup lang="ts">
/**
 * Zero manual imports!
 * - 'ref' is from unplugin-auto-import
 * - 'useRoute' is from unplugin-vue-router
 */
const route = useRoute('/blog/[id]')
const data = ref(null)
</script>

<template>
  <BaseHeader />
  <IMdiHome />
  <h1>Post: {{ route.params.id }}</h1>
</template>
```

## Vapor Mode: The Future of Vue

**Vapor Mode** is the most significant architectural shift in Vue.js since the transition from Vue 2 to Vue 3. Currently targeted for **Vue 3.6** (experimental), it is a "compiler-first" rendering strategy designed to make Vue applications faster, lighter, and more memory-efficient.

### What is Vapor Mode?

Traditional Vue components are compiled into a **Virtual DOM (VDOM)** render function. At runtime, Vue creates a virtual tree, compares it to the previous one ("diffing"), and then applies changes to the real DOM.

**Vapor Mode** eliminates this entire process. Inspired by frameworks like **Solid.js**, it compiles your templates directly into standard JavaScript that performs **fine-grained DOM updates**. Instead of re-rendering a component tree, it executes tiny, isolated functions that update only the specific node that changed.

### Traditional VDOM vs Vapor Mode

| Feature | Traditional VDOM | Vapor Mode |
| --- | --- | --- |
| **Rendering** | Generates VNodes; diffs trees at runtime | Directly manipulates the DOM |
| **Memory** | Higher (stores VNode trees in memory) | Extremely Low (no virtual objects) |
| **Bundle Size** | Includes a ~15-20kb VDOM runtime | Minimal; can drop the VDOM runtime entirely |
| **Performance** | Fast (highly optimized in Vue 3) | "Blazing" (near-native speed) |
| **Update Scope** | Component-level (usually) | Property-level (fine-grained) |

### Why Vapor Mode Matters

- **Performance:** Vapor components can be up to **50% faster** in raw rendering benchmarks by bypassing the "patching" phase of the Virtual DOM
- **Memory:** By removing the VDOM tree, memory usage for large lists (e.g., thousands of items) is significantly reduced
- **Bundle Size:** In a "pure Vapor" app, you can theoretically exclude the VDOM runtime entirely, leading to much smaller initial JS payloads

### Enabling Vapor Mode

Vue has designed Vapor to be a **progressive opt-in**. You won't need to rewrite your logic; you simply tell the compiler to treat the component differently.

#### Component-Level Vapor

Add the `vapor` attribute to your `<script setup>` tag:

```vue
<script setup vapor>
import { ref } from 'vue/vapor' // Note the specific vapor-optimized entry point

const count = ref(0)
const increment = () => count.value++
</script>

<template>
  <button @click="increment">Count is: {{ count }}</button>
</template>
```

#### App-Level Vapor

To get the full benefit (dropping the VDOM runtime entirely from your bundle):

```javascript
import { createVaporApp } from 'vue'
import App from './App.vue'

// This app uses ZERO Virtual DOM
createVaporApp(App).mount('#app')
```

### Vite Configuration for Vapor

To experiment with Vapor Mode in a Vite project (requires `3.6.0-alpha` or later):

```javascript
// vite.config.js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [
    vue({
      // Enable Vapor Mode compilation for components
      template: {
        compilerOptions: {
          // experimental vapor mode flags
        }
      }
    })
  ]
})
```

### Known Incompatibilities & Limitations

Because Vapor Mode uses a completely different runtime, not all existing Vue features are supported:

- **Composition API Only:** Vapor Mode **does not support the Options API** (`data()`, `methods`, etc.). It requires `<script setup>` or the Composition API
- **No `getCurrentInstance()`:** This common internal helper (used by many libraries like `vue-i18n`) returns `null` in Vapor components, causing some plugins to break
- **Feature Gaps:** In the current experimental state, features like `<Transition>`, `<KeepAlive>`, and `<Suspense>` are still being ported over
- **Virtual DOM Interop:** If you want to mix VDOM components and Vapor components, you must use the `vaporInteropPlugin`. However, doing so means you still ship the VDOM runtime, negating bundle-size benefits
- **Directives:** Custom directives have a slightly different API in Vapor Mode to allow for more efficient, direct DOM access

> **Warning:** Vapor Mode is still experimental. In the current alpha, mixing Vapor components with standard VDOM components works, but you may encounter limitations with certain third-party libraries that rely on VDOM internals.

### Current Status (Late 2025)

Vapor Mode is currently in a **public preview/experimental phase** within the Vue 3.x lifecycle. It is stable enough for experimentation and performance-critical sub-components but is not yet recommended as the default for large-scale production enterprise apps unless you are prepared to handle the lack of third-party library support.

## Best Practices and Patterns

### Composition API Patterns with Headless UI

When using Headless UI in a large project, you'll often want to wrap components into your own "Base" components (e.g., `BaseModal.vue`):

- **Transparency:** Always pass `$attrs` or use `v-bind="$attrs"` if you wrap Headless UI components to ensure events like `@close` still bubble up correctly
- **Portals:** The `Dialog` component uses a Portal by default to render at the end of `<body>`. This prevents `z-index` or `overflow: hidden` issues in your parent containers

### Composable Guidelines

- Return reactive values (`ref` or `reactive` objects)
- Handle lifecycle cleanup in the composable itself
- Use clear, descriptive function names (prefix with `use`)
- Keep composables focused on a single concern
- Document the composable's purpose and return types

### TypeScript Best Practices

- Prefer type-based prop declarations over runtime declarations
- Use `withDefaults` for default values with type-based props
- Leverage `defineSlots` for type-safe scoped slots (Vue 3.3+)
- Use interfaces for complex prop types
- Enable strict mode in `tsconfig.json`

### Performance Optimization

1. **Use `ref` for primitives:** Lighter than `reactive` for simple values
2. **Lazy-load heavy components:** Use `defineAsyncComponent`
3. **Consider Vapor Mode for lists:** Especially beneficial for large data sets
4. **Leverage unplugin tree-shaking:** Only import what you need
5. **Use `v-once` for static content:** Prevents unnecessary re-renders

## Quick Reference

### Script Setup Macros

```typescript
// No imports needed for these macros
defineProps<{ title: string }>()
defineEmits<{ (e: 'update', value: string): void }>()
defineSlots<{ default(): any }>()
defineExpose({ methodName })
```

### Reactivity Shortcuts

```typescript
import { ref, reactive, computed, watch, watchEffect } from 'vue'

const count = ref(0)
const state = reactive({ name: 'Alice' })
const double = computed(() => count.value * 2)
watch(count, (newVal, oldVal) => {})
watchEffect(() => console.log(count.value))
```

### Lifecycle Hooks

```typescript
import {
  onBeforeMount, onMounted,
  onBeforeUpdate, onUpdated,
  onBeforeUnmount, onUnmounted
} from 'vue'
```

### Unplugin Minimal Setup

```typescript
// vite.config.ts
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import Icons from 'unplugin-icons/vite'

export default defineConfig({
  plugins: [
    AutoImport({
      imports: ['vue', 'vue-router'],
      dts: true,
    }),
    Components({ dts: true }),
    Icons({ compiler: 'vue3' }),
  ],
})
```

### Headless UI Components

```typescript
import {
  Menu, MenuButton, MenuItems, MenuItem,
  Dialog, DialogPanel, DialogTitle,
  TabGroup, TabList, Tab, TabPanels, TabPanel,
  Combobox, ComboboxInput, ComboboxOptions, ComboboxOption,
  Disclosure, DisclosureButton, DisclosurePanel,
  Listbox, ListboxButton, ListboxOptions, ListboxOption,
  Popover, PopoverButton, PopoverPanel,
  Switch, SwitchGroup, SwitchLabel,
  TransitionRoot, TransitionChild
} from '@headlessui/vue'
```

## Resources

### Official Documentation

- [Vue 3 Documentation](https://vuejs.org/)
- [Vue 3 TypeScript Guide](https://vuejs.org/guide/typescript/overview.html)
- [Composition API RFC](https://github.com/vuejs/rfcs/blob/master/active-rfcs/0013-composition-api.md)
- [Headless UI for Vue](https://headlessui.com/)
- [Unplugin Organization](https://github.com/unplugin)

### Key Repositories

- [Vue Core](https://github.com/vuejs/core)
- [Vapor Mode Tracking](https://github.com/vuejs/core-vapor)
- [VueUse](https://github.com/vueuse/vueuse) - Collection of essential Vue composables
- [unplugin-auto-import](https://github.com/antfu/unplugin-auto-import)
- [unplugin-vue-components](https://github.com/antfu/unplugin-vue-components)
- [unplugin-icons](https://github.com/antfu/unplugin-icons)
- [unplugin-vue-router](https://github.com/posva/unplugin-vue-router)

### Further Learning

- [Vue Mastery](https://www.vuemastery.com/) - Premium Vue training
- [Vue School](https://vueschool.io/) - Free and premium courses
- [Composition API Patterns](https://www.patterns.dev/posts/vue-composition-api/) - Design patterns guide
