# Headless UI

**Headless UI** is a collection of completely unstyled, accessible UI components created by Tailwind Labs. It handles keyboard navigation, ARIA attributes, and focus management while leaving all styling to you.

## Philosophy

Unlike component libraries like Vuetify or Element Plus, Headless UI provides **logic without opinions**:

- **Zero CSS** - No styles to override or fight against
- **Accessible by default** - WCAG-compliant with proper ARIA roles
- **Full control** - You define the HTML structure and styling
- **Tailwind-optimized** - Works seamlessly with Tailwind CSS utility classes

## Installation

```bash
npm install @headlessui/vue
```

Headless UI includes TypeScript types out of the box (no `@types` package needed).

## Core Patterns

### Slot Props for State

Headless UI components expose internal state through scoped slots, allowing you to style based on component state.

```vue
<MenuItem v-slot="{ active, disabled }">
  <button
    :class="[
      active ? 'bg-blue-500 text-white' : 'text-gray-900',
      disabled ? 'opacity-50 cursor-not-allowed' : '',
    ]"
  >
    Edit
  </button>
</MenuItem>
```

### The `as` Prop

Components accept an `as` prop to customize the rendered element:

```vue
<!-- Render as <nav> instead of default <div> -->
<Disclosure as="nav">
  <DisclosureButton>Menu</DisclosureButton>
</Disclosure>

<!-- Render without wrapper using Fragment -->
<Menu as="template">
  <MenuButton>Options</MenuButton>
</Menu>
```

## Components

### Menu (Dropdown)

Fully accessible dropdown menu with keyboard navigation and ARIA attributes.

```vue
<template>
  <Menu as="div" class="relative inline-block text-left">
    <MenuButton
      class="inline-flex w-full justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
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
          <MenuItem v-slot="{ active }">
            <button
              :class="[
                active ? 'bg-blue-500 text-white' : 'text-gray-900',
                'group flex w-full items-center rounded-md px-2 py-2 text-sm',
              ]"
            >
              Delete
            </button>
          </MenuItem>
        </div>
      </MenuItems>
    </transition>
  </Menu>
</template>

<script setup lang="ts">
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue'
</script>
```

**Key Features:**

- Arrow key navigation
- Escape to close
- Click outside to close
- Focus trap when open
- ARIA `role="menu"` and `role="menuitem"`

### Dialog (Modal)

Accessible modal with scroll lock, focus trap, and backdrop dismiss.

```vue
<template>
  <button @click="isOpen = true">Open Dialog</button>

  <TransitionRoot :show="isOpen" as="template">
    <Dialog @close="isOpen = false" class="relative z-50">
      <!-- Backdrop -->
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

      <!-- Dialog content -->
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
            <DialogPanel
              class="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all"
            >
              <DialogTitle class="text-lg font-medium leading-6 text-gray-900">
                Payment Successful
              </DialogTitle>

              <div class="mt-2">
                <p class="text-sm text-gray-500">
                  Your payment has been processed successfully.
                </p>
              </div>

              <div class="mt-4">
                <button
                  type="button"
                  class="inline-flex justify-center rounded-md border border-transparent bg-blue-100 px-4 py-2 text-sm font-medium text-blue-900 hover:bg-blue-200"
                  @click="isOpen = false"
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

const isOpen = ref(false)
</script>
```

**Key Features:**

- Body scroll lock when open
- Focus trap (Tab cycles within modal)
- Escape to close
- Click backdrop to close
- Renders in portal (end of `<body>`) to avoid z-index issues

### Combobox (Autocomplete)

Type-safe searchable select with filtering.

```vue
<template>
  <Combobox v-model="selectedPerson">
    <div class="relative mt-1">
      <ComboboxInput
        class="w-full rounded-lg border border-gray-300 py-2 pl-3 pr-10 text-sm"
        :displayValue="(person) => (person as Person)?.name"
        @change="query = $event.target.value"
      />

      <ComboboxButton class="absolute inset-y-0 right-0 flex items-center pr-2">
        <ChevronDownIcon class="h-5 w-5 text-gray-400" />
      </ComboboxButton>

      <ComboboxOptions
        class="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 shadow-lg ring-1 ring-black/5"
      >
        <ComboboxOption
          v-for="person in filteredPeople"
          :key="person.id"
          :value="person"
          v-slot="{ selected, active }"
        >
          <li
            :class="[
              'relative cursor-pointer select-none py-2 pl-10 pr-4',
              active ? 'bg-blue-600 text-white' : 'text-gray-900',
            ]"
          >
            <span :class="['block truncate', selected ? 'font-medium' : 'font-normal']">
              {{ person.name }}
            </span>
            <span
              v-if="selected"
              class="absolute inset-y-0 left-0 flex items-center pl-3"
            >
              ✓
            </span>
          </li>
        </ComboboxOption>
      </ComboboxOptions>
    </div>
  </Combobox>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Combobox, ComboboxInput, ComboboxButton, ComboboxOptions, ComboboxOption } from '@headlessui/vue'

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

**Key Features:**

- Arrow key navigation
- Type-ahead search
- Multi-select support
- Custom filtering logic
- Full TypeScript support

### Tabs

Accessible tab navigation with keyboard support.

```vue
<template>
  <TabGroup>
    <TabList class="flex space-x-1 rounded-xl bg-blue-900/20 p-1">
      <Tab
        v-for="category in categories"
        :key="category"
        v-slot="{ selected }"
        as="template"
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
        v-for="(posts, idx) in Object.values(categoryPosts)"
        :key="idx"
        class="rounded-xl bg-white p-3"
      >
        <ul>
          <li v-for="post in posts" :key="post.id" class="p-3 hover:bg-gray-100">
            <h3 class="text-sm font-medium">{{ post.title }}</h3>
            <p class="text-xs text-gray-500">{{ post.date }}</p>
          </li>
        </ul>
      </TabPanel>
    </TabPanels>
  </TabGroup>
</template>

<script setup lang="ts">
import { TabGroup, TabList, Tab, TabPanels, TabPanel } from '@headlessui/vue'

interface Post {
  id: number
  title: string
  date: string
}

const categories = ['Recent', 'Popular', 'Trending']

const categoryPosts: Record<string, Post[]> = {
  Recent: [
    { id: 1, title: 'Vue 3.6 Released', date: '2h ago' },
  ],
  Popular: [
    { id: 2, title: 'Composition API Guide', date: 'Jan 12' },
  ],
  Trending: [
    { id: 3, title: 'Vapor Mode Overview', date: '1d ago' },
  ],
}
</script>
```

**Key Features:**

- Arrow key navigation (left/right)
- Home/End key support
- ARIA `role="tablist"` and `role="tab"`
- Automatic panel switching

## Advanced Patterns

### Tailwind CSS Plugin

Use the official `@headlessui/tailwindcss` plugin to style based on component state:

```bash
npm install -D @headlessui/tailwindcss
```

**Tailwind Config:**

```javascript
// tailwind.config.js
module.exports = {
  plugins: [
    require('@headlessui/tailwindcss'),
  ],
}
```

**Usage:**

```vue
<template>
  <Disclosure v-slot="{ open }">
    <!-- Rotate icon when open using ui-open modifier -->
    <DisclosureButton>
      <ChevronUpIcon class="ui-open:rotate-180 transition" />
    </DisclosureButton>
  </Disclosure>
</template>
```

**Available Modifiers:**

- `ui-open:*` - Applies when component is open
- `ui-active:*` - Applies when item is active (hover/focus)
- `ui-selected:*` - Applies when item is selected
- `ui-disabled:*` - Applies when item is disabled

### Wrapping in Base Components

Create reusable wrapper components:

```vue
<!-- components/BaseDialog.vue -->
<template>
  <TransitionRoot :show="isOpen" as="template">
    <Dialog @close="emit('close')" class="relative z-50">
      <TransitionChild as="template" v-bind="backdropTransition">
        <div class="fixed inset-0 bg-black/25" />
      </TransitionChild>

      <div class="fixed inset-0 overflow-y-auto">
        <div class="flex min-h-full items-center justify-center p-4">
          <TransitionChild as="template" v-bind="panelTransition">
            <DialogPanel class="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
              <slot />
            </DialogPanel>
          </TransitionChild>
        </div>
      </div>
    </Dialog>
  </TransitionRoot>
</template>

<script setup lang="ts">
import { TransitionRoot, TransitionChild, Dialog, DialogPanel } from '@headlessui/vue'

interface Props {
  isOpen: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const backdropTransition = {
  enter: 'duration-300 ease-out',
  enterFrom: 'opacity-0',
  enterTo: 'opacity-100',
  leave: 'duration-200 ease-in',
  leaveFrom: 'opacity-100',
  leaveTo: 'opacity-0',
}

const panelTransition = {
  enter: 'duration-300 ease-out',
  enterFrom: 'opacity-0 scale-95',
  enterTo: 'opacity-100 scale-100',
  leave: 'duration-200 ease-in',
  leaveFrom: 'opacity-100 scale-100',
  leaveTo: 'opacity-0 scale-95',
}
</script>
```

**Usage:**

```vue
<template>
  <BaseDialog :is-open="isOpen" @close="isOpen = false">
    <h2>My Dialog</h2>
    <p>Content goes here</p>
  </BaseDialog>
</template>
```

## Comparison

| Feature | Headless UI | Traditional (Vuetify) |
| --- | --- | --- |
| **Styling** | 100% custom (Tailwind) | Built-in (CSS overrides) |
| **Bundle Size** | Very small (~10kb) | Large (~200kb+) |
| **Accessibility** | Best-in-class | Good, but inflexible |
| **Markup Control** | Full control | Library dictates DOM |
| **Learning Curve** | Low (if using Tailwind) | Medium (learn API) |

## Best Practices

### DO

- **Use the `as` prop for semantic HTML** - Ensure proper HTML structure
- **Combine with Tailwind CSS** - Designed for utility-first styling
- **Leverage slot props** - Style based on `active`, `selected`, `disabled` states
- **Use `TransitionRoot` for coordinated animations** - Ensures proper enter/leave timing
- **Wrap in base components** - Reduce duplication across your app

### DON'T

- **Don't fight the library** - If you need fully custom behavior, build from scratch
- **Don't skip transitions** - Users expect visual feedback for state changes
- **Don't forget ARIA** - Headless UI handles it, but check custom wrappers
- **Don't inline complex logic** - Extract state management to composables

## Related

- [SKILL.md](./SKILL.md) - Vue.js core concepts
- [Tailwind CSS](https://tailwindcss.com/) - Pairs perfectly with Headless UI
- [Official Docs](https://headlessui.com/) - Complete component reference
