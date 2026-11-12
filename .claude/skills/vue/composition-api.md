# Composition API component contracts

Verified 2026-11-11 against Vue 3.6.0-rc.14. These APIs also serve VDOM Composition API components; add the Vapor marker for this repository's new components and read [Vapor constraints](vapor-mode.md).

## Props, events, models, slots, and exposed methods

```vue
<script setup vapor lang="ts">
import { computed, useTemplateRef } from 'vue'

const { title, disabled = false } = defineProps<{
  title: string
  disabled?: boolean
}>()
const model = defineModel<string>({ required: true })
const emit = defineEmits<{ commit: [value: string] }>()
defineSlots<{
  hint(props: { length: number }): unknown
}>()
const input = useTemplateRef<HTMLInputElement>('input')
const length = computed(() => model.value.length)
function focus() { input.value?.focus() }
defineExpose({ focus })
</script>

<template>
  <label>
    {{ title }}
    <input ref="input" v-model="model" :disabled="disabled">
  </label>
  <slot name="hint" :length="length" />
  <button type="button" :disabled="disabled" @click="emit('commit', model)">
    Save
  </button>
</template>
```

`defineProps`, `defineEmits`, `defineModel`, `defineSlots`, `defineExpose`, and `defineOptions` are compiler macros; do not import them. Normal Vue functions need imports. `defineSlots` describes the slot contract; its return type is currently ignored for slot-content checking. Avoid `any` just to silence a real contract error.

In Vue 3.5+, destructured props remain reactive **inside the same script setup block** because the compiler rewrites access. For a watcher or composable, use `() => title`, not `title`; the latter passes a string snapshot. `withDefaults(defineProps<Props>(), ...)` remains supported; mutable object/array defaults there require factories. Type declarations generate runtime prop metadata where possible; they are not full validation of external data, and complex conditional types cannot always be resolved by the compiler.

For a named model use `defineModel<number>('page', { required: true })` with parent `v-model:page`. A child model default can diverge from an undefined parent ref; prefer an explicit parent initial value or required model. Modifiers and transformers belong in the model contract when needed.

## Reactivity and DOM access

- Use `computed` for synchronous, side-effect-free derivation. Async work belongs in a watcher or explicit action.
- Destructuring a normal `reactive` object loses property tracking; use `toRefs` or getters. This differs from the compiler's special handling of destructured props.
- `shallowRef` suits external objects and immutable large data: replace `.value` to notify consumers. Avoid deep proxying third-party instances unnecessarily.
- Template refs can be null before mount and after conditional removal. For DOM measurements after updates, use `nextTick` or a watcher with `flush: 'post'`.
- A script-setup component is closed by default. Expose only the required methods, before any top-level `await`. Do not depend on `$el` or instance internals in Vapor.
- Use `defineOptions({ inheritAttrs: false })` and explicit `v-bind="$attrs"` when selecting the attribute target of a multi-root component. Declare emitted events so listeners are classified correctly.
- Register lifecycle hooks synchronously during setup. Async setup/top-level await requires an appropriate rendering boundary; see Vapor's Suspense limitation before using it.

For shared services, use `InjectionKey<Service>` with `provide`/`inject`, handle a missing provider explicitly, and keep provider-owned state mutation behind actions where appropriate.

Sources: [script setup](https://vuejs.org/api/sfc-script-setup.html), [TypeScript with Composition API](https://vuejs.org/guide/typescript/composition-api.html), [reactivity utilities](https://vuejs.org/api/reactivity-utilities.html), [template refs](https://vuejs.org/guide/essentials/template-refs.html).
