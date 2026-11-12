# Vue Vapor Mode (Vue 3.6+)

Vapor Mode compiles a Vue SFC template to direct DOM creation and fine-grained reactive effects instead of a Virtual DOM tree and diff. It is opt-in per component, so Vapor and VDOM components can coexist through Vue's interop support.

## Status and policy

- **Current baseline (verified 2026-11-11):** Vue `3.6.0-rc.14`, released October 30, 2026. This repository explicitly accepts the 3.6 prerelease and targets Vapor first.
- **New work:** Use `<script setup vapor lang="ts">` for new components here and `createVaporApp()` for a wholly Vapor app. Composition API is required in both rendering modes.
- **Existing apps:** Vapor is an opt-in rendering mode, not an automatic migration. Upgrade and measure first; introduce Vapor in a self-contained, performance-sensitive route or widget where the interop boundary is clear.
- **Stability:** The feature set is broad and the RC changelog shows ongoing fixes, particularly around SSR/hydration and interop. Pin the selected RC; check the official changelog and compiler/plugin compatibility before deliberately updating it. Revisit this guidance when Vue 3.6 becomes stable.

Vue 3.6 also rewrites `@vue/reactivity` around alien-signals. That reactivity improvement applies to both rendering modes; benchmark the 3.6 upgrade on its own before attributing gains to Vapor.

## How Vapor differs from VDOM

| | VDOM mode (default) | Vapor mode |
| --- | --- | --- |
| Template output | Render function producing VNodes | Direct DOM creation plus effects for dynamic bindings |
| Updates | Re-render and patch changed VDOM | Dirty bindings update the DOM directly |
| Structural units | VNodes | Blocks for structures such as branches, loops, and fragments |
| Component instance | Public instance proxy is available | No public instance proxy; `getCurrentInstance()` returns `null` |
| Runtime | VDOM runtime | Vapor runtime; a pure Vapor build can tree-shake the VDOM runtime |

The reactivity APIs (`ref`, `computed`, `watch`, and composables) are shared. Templates remain ordinary Vue templates. Since Vapor has no VNode tree to diff or inspect, `v-memo` and code that walks slot VNodes do not apply.

## Opt in

Vapor components use Composition API with `<script setup>` or a template-only SFC. Options API components are not supported.

```vue
<script setup vapor lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <button @click="count++">Count: {{ count }}</button>
</template>
```

`<script vapor>` is shorthand for `<script setup vapor>`. A template-only component can instead opt in with `<template vapor>`.

### Mounting an app

For an app whose components and runtime dependencies are all Vapor, use the Vapor entry point:

```ts
import { createVaporApp } from 'vue'
import App from './App.vue'

createVaporApp(App).mount('#app')
```

`createVaporSSRApp` hydrates server-rendered Vapor output on the client; server rendering uses the matching `vue/server-renderer`. In a mixed app, register the interop plugin on the normal app:

```ts
import { createApp, vaporInteropPlugin } from 'vue'
import App from './App.vue'

createApp(App).use(vaporInteropPlugin).mount('#app')
```

A Vapor-root app using any VDOM dependency also needs `createVaporApp(App).use(vaporInteropPlugin)`. Render-function and JSX components remain VDOM components. They can participate through interop. Interop brings both runtimes into a mixed app, so the VDOM bundle-size reduction applies to a pure Vapor app, not a mixed one. Prefer distinct rendering regions and avoid deep mixed nesting, especially where slots or refs cross the boundary.

Vue 3.6 exports additional Vapor APIs from `vue`, including `defineVaporComponent`, `defineVaporAsyncComponent`, `VaporTeleport`, `VaporKeepAlive`, `defineVaporCustomElement`, `defineVaporSSRCustomElement`, and the `VaporDirective` type. Check exports/types of the installed RC before building abstractions; avoid internal compiler helpers.

## Toolchain

| Package | Verified baseline as of 2026-11-11 |
| --- | --- |
| `vue` | Pin `3.6.0-rc.14`; keep any direct `@vue/*` compiler/runtime dependencies aligned. |
| `@vitejs/plugin-vue` | This repo uses `6.0.10`, including RC compatibility and compiler fixes; do not copy the old 6.0.8 minimum as the recommended baseline. |
| `vite` | Use a Vite version allowed by the installed plugin-vue version's peer dependencies. |
| `vue-tsc` / language tools | This repo uses `3.3.14`; type checking must actually parse Vapor SFCs. Check language-tools release notes on upgrades. |

The Vite Vue plugin forwards the SFC Vapor marker to the Vue compiler. If a dependency prebundles or re-exports `vue`, ensure `createVaporApp` and `vaporInteropPlugin` are exposed when the application needs them.

## Unsupported features and migration checks

| Limitation | Impact / response |
| --- | --- |
| Options API | Convert the component to Composition API before opting in. |
| `app.config.globalProperties` | Vapor components cannot access globals such as `$http` or `$filters`; use explicit imports or typed `provide` / `inject`. |
| `getCurrentInstance()` | Returns `null`; audit application code and dependencies that rely on the internal instance. |
| `@vue:xxx` element lifecycle listeners | These VDOM-specific listeners are not available on Vapor DOM elements. |
| `v-memo` | Not supported; fine-grained effects make manual VNode memoization inapplicable. |
| Component template refs | A Vapor child ref does not provide the VDOM public instance fields (`$el`, `$props`, `$attrs`, `$slots`, `$refs`). Expose the needed API explicitly with `defineExpose()`. |
| VNode-based libraries / render functions | Keep components that depend on VNodes on the VDOM side or place them behind an interop boundary. |

Before converting a region, inventory Options API components, global properties, `getCurrentInstance()`, `v-memo`, child instance access, custom directives, and any code that inspects slot VNodes.

## Vapor-specific gotchas

### Event listeners and delegation

Since rc.2, event listeners attach directly to elements by default, matching native and VDOM behavior. The Vapor-only `.delegate` modifier opts a static native-element event into document-level delegation:

```vue
<script setup vapor lang="ts">
import { ref } from 'vue'
const clicks = ref(0)
</script>

<template>
  <button type="button" @click.delegate="clicks++">{{ clicks }}</button>
</template>
```

Use delegation deliberately, for example to reduce listener count for bubbling clicks in a large list; benchmark before assuming it improves performance. An ancestor calling `stopPropagation()` prevents a delegated event from reaching `document`. The older `compilerOptions.eventDelegation` option was removed in rc.2.

### Slots execute rendering logic

Calling `slots.default()` to check whether content exists or inspect its children is not a side-effect-free peek. It runs slot rendering, creates blocks and effects, and can claim SSR DOM during hydration. Calling it more than once or only to test it can duplicate work or disrupt hydration.

Render slots in the template and base fallback behavior on explicit reactive state or real data. Code that walks `slots.default()` VNode children has no mechanical Vapor equivalent; redesign around data-driven `v-for` or an explicit item slot.

### Custom directives have a different interface

Vapor directives are functions. The value and argument are reactive getters; object-form VDOM directives (`mounted` / `updated`) are not supported in Vapor templates.

```ts
import { watchEffect, type VaporDirective } from 'vue'

const textDirective: VaporDirective = (el, value) => {
  if (!value || !(el instanceof Element)) return

  watchEffect(() => {
    el.textContent = String(value())
  })
}
```

Effects created within the directive are cleaned up with the component scope; a directive may also return a cleanup function. Audit every directive used in the region, including third-party directives, and provide a Vapor-shaped implementation where needed. Directives on slot outlet roots are warned about rather than applied, and lifecycle hooks called inside a custom directive warn.

### SSR, hydration, and interop

SSR and hydration have received many fixes across the RCs and remain an area to exercise carefully. Test SSR pages, async setup, forms, lists, transitions, and KeepAlive behavior after upgrades. Investigate hydration mismatch warnings instead of treating them as harmless noise.

Interop covers common props, events, and slots, but not every library edge case. Keep the boundary at a route, page, or self-contained widget when possible; minimize slot crossings and avoid refs from Vapor code into VDOM children. If a VDOM component library misbehaves inside Vapor, keep that subtree on the VDOM side.

Switching a component between Vapor and VDOM causes a full module reload in supported plugin-vue versions; expect this during development.

## Adoption checklist

1. For an existing region, record behavior and performance before conversion. Measure the Vue 3.6 reactivity upgrade separately.
2. Inventory unsupported APIs, dependencies, directives, and VNode/slot introspection in the candidate region.
3. Draw a boundary around a route or self-contained widget and identify the props, events, slots, injections, and refs that cross it.
4. Install a compatible Vue 3.6 RC and plugin-vue toolchain; enable interop for a mixed app.
5. Convert the region, exercise behavior including SSR where applicable, and re-measure. Keep Vapor where the measured benefit justifies maintaining the mixed-rendering boundary.

In this Vapor-first library, redesign unsupported code or isolate a documented VDOM boundary. Measure performance to guide optimization; a rendering bottleneck is not a prerequisite for following the project's Vapor convention.

## References

- [Vue Vapor release overview](https://github.com/vuejs/core/releases/tag/v3.6.0-rc.1) — app creation, interop, and unsupported instance/VNode APIs.
- [Vue core releases](https://github.com/vuejs/core/releases) — current version and release status.
- [Vue core changelog, minor branch](https://github.com/vuejs/core/blob/minor/CHANGELOG.md) — RC-specific compiler, runtime, SSR, and interop fixes.
- [Vue core Vapor runtime README](https://github.com/vuejs/core/blob/minor/packages/runtime-vapor/README.md) — runtime packaging notes; use the release overview for feature guidance.
- [Vite plugin-vue changelog](https://github.com/vitejs/vite-plugin-vue/blob/main/packages/plugin-vue/CHANGELOG.md) — supported plugin versions and Vapor-related changes.
- [Alien Signals](https://github.com/stackblitz/alien-signals) — reactivity implementation used by Vue 3.6.

## Current RC additions and repository toolchain

RC.10–RC.14 include continuing fixes for slots, interop, forms, transitions, and hydration; RC.14 also adds devtools component hooks. Avoid obsolete claims that Vapor has no SSR, transitions, or devtools support. Test the specific behavior and inspector version instead of inferring complete parity from those additions. Suspense remains a VDOM boundary: do not assume a pure-Vapor Suspense implementation; test async setup beneath VDOM Suspense through interop.

`vue({ features: { vapor: true } })` can force eligible script-setup SFCs into Vapor mode, but this repo's per-SFC marker makes boundaries explicit. Do not globally force third-party VDOM wrappers into Vapor.

The existing `vite.config.ts` imports `scripts/register-sfc-ts.cjs` before initializing the plugin. It calls `registerTS` for imported prop-type resolution with a TypeScript JS compiler API. Preserve this initialization in custom compiler hosts and relevant test configs. This repo uses TypeScript 7 for its workspace compiler and a TS 5.9 API alias for Vue tooling through `.pnpmfile.cjs`; neither is evidence that every Vue tool supports TS7's API.

## Ecosystem and verification

Read [VueUse](vueuse.md), [Pinia](pinia.md), [routing](routing.md), [I18n](i18n.md), or [build transforms](unplugin.md) for the package being integrated. Shared reactivity does not guarantee instance-, directive-, or VNode-based APIs work in Vapor.

For public components test initial props, reactive prop replacement, emitted payloads, named/scoped slot updates, `v-model`, keyed list reorder/removal, conditional DOM refs, and scope cleanup. Also test a VDOM host with interop if supported. Real-browser tests should assert DOM and user actions rather than VDOM-only `wrapper.vm` internals. This repository already has pure-Vapor and mixed-app cases in `tests/vapor-mode/SimpleVaporComponent.browser.spec.ts`.

For SSR, test matching server/client state and intentional mismatch recovery, not just server HTML generation. Check production bundles separately: introducing RouterView or another VDOM dependency can eliminate the pure-Vapor size advantage even if every authored page uses a Vapor marker.
