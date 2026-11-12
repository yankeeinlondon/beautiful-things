# Composables and effect ownership

Verified 2026-11-11. Prefer an existing [VueUse utility](vueuse.md) when its semantics fit; keep domain behavior in a small `use*` function.

Accept `MaybeRefOrGetter<T>` for reactive inputs and call `toValue` inside a tracked getter/effect. Return a plain object of refs and actions so destructuring preserves reactivity. Register hooks and cleanup synchronously in an active setup/effect scope. Pure reactivity helpers can run outside components; lifecycle/injection-dependent helpers need the corresponding context. There is no React-style unconditional hook-order rule, but effects created by callbacks or after arbitrary `await` need explicit ownership and disposal.

## Async request with cancellation and stale-result protection

This example is client-side; it deliberately does not claim SSR prefetch/cache semantics. Its decoder validates unknown response data rather than treating a generic type parameter as runtime validation.

```ts
import { shallowRef, toValue, watch, type MaybeRefOrGetter } from 'vue'

export function useJson<T>(
  url: MaybeRefOrGetter<string>,
  decode: (input: unknown) => T,
) {
  const data = shallowRef<T | null>(null)
  const error = shallowRef<Error | null>(null)
  const loading = shallowRef(false)

  watch(() => toValue(url), async (value, _old, onCleanup) => {
    const controller = new AbortController()
    let active = true
    onCleanup(() => {
      active = false
      controller.abort()
    })
    loading.value = true
    error.value = null
    data.value = null
    try {
      const response = await fetch(value, { signal: controller.signal })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const parsed = decode(await response.json())
      if (active) data.value = parsed
    } catch (cause) {
      if (active) error.value = cause instanceof Error ? cause : new Error(String(cause))
    } finally {
      if (active) loading.value = false
    }
  }, { immediate: true })

  return { data, error, loading }
}
```

Call this synchronously from setup so stopping the owning scope cancels pending work. The watcher callback's `onCleanup` is valid; `onWatcherCleanup` is an alternative (3.5+) that must be registered before the first `await`. `watchEffect` tracks only synchronous reads before its first `await`. Prefer `watch` when the dependency should be explicit. `flush: 'sync'` runs without batching; reserve it for cases that require it.

## Timers and resources

```ts
import { onScopeDispose } from 'vue'

export function useInterval(callback: () => void, delay = 1000) {
  let timer: ReturnType<typeof setInterval> | undefined
  function stop() {
    if (timer !== undefined) clearInterval(timer)
    timer = undefined
  }
  function start() {
    if (timer === undefined) timer = setInterval(callback, delay)
  }
  onScopeDispose(stop)
  return { start, stop }
}
```

Create within an active scope; start on mount or from a client interaction. For debounce use VueUse `refDebounced`/`watchDebounced`, or dispose any pending timeout yourself. Use `onScopeDispose` for scope-owned resources, including composables in stores and explicit `effectScope`s; `onUnmounted` is appropriate for component-specific work.

## SSR and Vapor

Defer `window`, `document`, observers, storage, and browser listeners until the client phase, or use SSR-aware VueUse wrappers. Create shared application state per request; a module-global mutable ref can leak state between users. An immediate async watcher does not automatically give the server renderer data-fetching semantics: use the app's SSR loader or `onServerPrefetch` as appropriate.

Shared reactivity is available in Vapor, but a helper using `getCurrentInstance`, VNode slot inspection, `$el`, or VDOM directives needs adaptation. Use explicit DOM refs and injected services instead of retrieving component internals.

Sources: [composables](https://vuejs.org/guide/reusability/composables.html), [watch and cleanup](https://vuejs.org/api/reactivity-core.html), [effect scopes](https://vuejs.org/api/reactivity-advanced.html#effectscope), [SSR](https://vuejs.org/guide/scaling-up/ssr.html).
