# Vue Router and file-based routing

Verified 2026-11-11: Vue Router **5.5.0** was released November 10. Router 5 integrates unplugin-vue-router. Choose configuration by installed major; do not run both file-routing plugins together. This repository is a component library, so routing belongs in host apps/examples unless the task explicitly adds a router integration.

## Router 5: current file routing

```ts
// vite.config.ts — file router must precede the SFC compiler
import { defineConfig } from 'vite'
import VueRouter from 'vue-router/vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [VueRouter({ dts: 'src/route-map.d.ts' }), vue()],
})
```

```ts
// router.ts
import { createRouter, createWebHistory } from 'vue-router'
import { routes, handleHotUpdate } from 'vue-router/auto-routes'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})
if (import.meta.hot) handleHotUpdate(router)
```

Pages such as `src/pages/users/[id].vue` generate `/users/:id`. Import `useRoute`, `useRouter`, and `createRouter` from `vue-router`; use generated names from `route-map.d.ts` rather than guessing them. Include that file in the TypeScript project. Configure the server to fall back to the app entry when using web history. SSR uses a router and `createMemoryHistory()` per request.

Use explicit route records if file routing is unnecessary. Lazy-load page components with `() => import('./pages/Example.vue')`.

## Router 4 + unplugin-vue-router: maintained-project path

For a project that retains the standalone plugin, use `unplugin-vue-router/vite` before `vue()`, generate a declaration file, and use its documented client types. Current standalone guidance imports runtime APIs from `vue-router` and generated routes from `vue-router/auto-routes`; older `vue-router/auto` examples should not be copied into a new setup.

When migrating to Router 5, remove the standalone dependency and replace:

| Previous import/config | Router 5 |
| --- | --- |
| `unplugin-vue-router/vite` | `vue-router/vite` |
| `unplugin-vue-router` utilities | `vue-router/unplugin` |
| `unplugin-vue-router/data-loaders/*` | documented exports under `vue-router/experimental` |
| `unplugin-vue-router/volar/*` | `vue-router/volar/*` |
| `unplugin-vue-router/client` types | remove; keep generated route types included |

Data loaders and the router resolver remain experimental; do not silently couple ordinary routing to them. For API auto-imports choose the resolver/preset from the installed router generation so a plain untyped preset does not erase typed route overloads.

## Composition API navigation

`useRoute()` returns reactive route data. Watch the relevant getter, e.g. `() => route.params.id`, instead of the entire route. Validate/normalize params before passing them into domain APIs. Cancel stale requests on param changes. Component reuse on a param-only navigation means `onMounted` alone is insufficient.

Use `onBeforeRouteLeave`/`onBeforeRouteUpdate` where appropriate. Guards can return a redirect or `false`; avoid mixing return-based control flow with legacy `next`. Await `router.push` and check navigation failures when the caller depends on navigation succeeding.

## Vapor boundary

Router's `RouterView` implementation is a VDOM component using render functions and component instances. File routing only generates route records; it does not turn RouterView or RouterLink into native Vapor components. A Vapor host using those components needs `vaporInteropPlugin`, or use a VDOM Composition API shell with Vapor route pages and interop installed on the app. Do not promise a VDOM-free bundle for either arrangement.

Router 5.5.0 includes a Vapor-related `useId` fallback, but that fix does not establish that every guard, view, ref, or transition integration is native Vapor. Test initial navigation, reused params, nested views, slots, redirects, back/forward, and page disposal. For SSR also test initial URL readiness and hydration.

Sources: [Router 5 migration](https://router.vuejs.org/guide/migration/v4-to-v5.html), [file routing setup](https://router.vuejs.org/file-based-routing/), [standalone unplugin-vue-router](https://uvr.esm.is/guide/), [Composition API](https://router.vuejs.org/guide/advanced/composition-api.html), [RouterView source](https://github.com/vuejs/router/blob/main/packages/router/src/RouterView.ts), [router changelog](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md).
