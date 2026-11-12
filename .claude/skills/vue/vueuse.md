# VueUse

Verified 2026-11-11: the current documented major is **15**; this repository already depends on `@vueuse/core ^15.0.0`. Check the individual function's current signature and browser support rather than copying an older overload. VueUse is modular: `@vueuse/core`, `@vueuse/shared`, integrations, and component/directive wrappers are distinct surfaces.

## Choose the smallest suitable API

| Need | Starting point |
| --- | --- |
| Listener on a changing DOM element | `useEventListener` |
| Debounced input or watcher | `refDebounced`, `watchDebounced` |
| Persistent preferences | `useStorage`, `useLocalStorage` |
| Element size or visibility | `useResizeObserver`, `useIntersectionObserver` |
| Managed timer | `useIntervalFn` |
| Fetching | `useFetch`; check abort/refetch behavior and app-level caching needs |

Use named imports; prefer composables over directive/component wrappers for Vapor. This example installs and removes listeners as the target ref changes and disposes them with the scope:

```vue
<script setup vapor lang="ts">
import { ref, useTemplateRef } from 'vue'
import { useEventListener } from '@vueuse/core'

const button = useTemplateRef<HTMLButtonElement>('button')
const clicks = ref(0)
useEventListener(button, 'click', () => clicks.value++)
</script>

<template>
  <button ref="button" type="button">Clicks: {{ clicks }}</button>
</template>
```

Pass the element ref, not `button.value` during setup (which is initially null), and do not use a component public instance as a DOM target in Vapor. Functions returning `stop`, `pause`, or `resume` allow earlier disposal when the lifetime is shorter than the scope.

Storage is a client preference mechanism. For SSR, consider `initOnMounted: true` on `useStorage` so server and first-client output share defaults; test the later update. `mergeDefaults` affects how existing stored objects combine with defaults; decide migrations and serialization explicitly. Avoid accessing `localStorage` at module evaluation. Supply a stable SSR value for media queries when the rendered markup depends on them.

## Vapor compatibility is per function

Ref/watch/effect-scope utilities and functions taking real DOM refs are good candidates for native Vapor usage. This is architectural reasoning, not certification of the entire package. Some VueUse helpers use a component instance (for example component lookup/unwrapping); directives exported by `@vueuse/components` can use the VDOM directive interface. Inspect the selected implementation and test mount, target replacement, and disposal in a pure Vapor app. A function being in `@vueuse/core` is not proof of compatibility.

`@vueuse/head` is sunset in favor of Unhead. This repository still lists it; for new head management consult [Unhead's migration guide](https://unhead.unjs.io/docs/vue/head/guides/get-started/migration). Treat migration as a separate code change with its own compatibility check.

Sources: [VueUse guide](https://vueuse.org/guide/), [best practices](https://vueuse.org/guide/best-practice.html), [guidelines](https://vueuse.org/guidelines), [useEventListener](https://vueuse.org/core/useEventListener/), [useStorage](https://vueuse.org/core/useStorage/), [instance utility source](https://github.com/vueuse/vueuse/blob/main/packages/shared/utils/vue.ts).
