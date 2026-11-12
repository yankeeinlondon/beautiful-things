# Vue build transforms

Verified 2026-11-11. These are optional build-time conveniences, not Vue runtime requirements. This library currently uses explicit imports; preserve that convention unless the task calls for auto-import setup. Explicit and automatic imports can coexist. Unplugins can be used in libraries if the published output contains real resolved imports and declares/externals its runtime dependencies correctly.

## unplugin-auto-import and unplugin-vue-components

```ts
// vite.config.ts — optional application configuration
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'

export default defineConfig({
  plugins: [
    vue(),
    AutoImport({
      imports: ['vue', '@vueuse/core'],
      dirs: ['src/composables'],
      dts: 'src/auto-imports.d.ts',
    }),
    Components({
      dirs: ['src/components'],
      dts: 'src/components.d.ts',
    }),
  ],
})
```

`unplugin-auto-import` inserts API imports. `unplugin-vue-components` resolves template component names into imports; this is not runtime global registration. Resolvers can also import library styles: review their output before using them with this repository's preset-only CSS delivery.

Generated declarations help editors and type checking but do not perform the runtime transformation. Ensure generated `.d.ts` files are included in tsconfig and that clean CI either generates them before type checking or receives committed, current files. Choose one generation policy and verify a clean checkout; do not require committing all generated files universally.

Configure ESLint for the actual project format. In TypeScript files, disabling core `no-undef` is the auto-import project's recommended route because TypeScript checks names. If retaining that rule, feed the generated globals into the active config; generating `.eslintrc-auto-import.json` alone does not configure ESLint flat config. Restrict scanned directories to avoid ambiguous names and accidental public API growth. `vueTemplate` API auto-import support is optional; enable only if needed.

Use `Components` resolvers only for dependencies already selected for the project. A resolver neither installs the library nor makes its components Vapor-compatible. For typed/file routing configuration and version-dependent resolver imports, read [routing](routing.md).

## Vapor transform caveat

The upstream component transform inspected on this date matches compiled `resolveComponent(...)` calls. Vapor can emit a different component-resolution path. Therefore ordinary VDOM auto-component success does not prove Vapor support; declarations can exist even when runtime imports were not inserted. Test the actual plugin/compiler combination with an otherwise-unimported child in a Vapor parent, inspect emitted imports, and assert DOM output in a browser. Prefer explicit SFC imports when that transform cannot resolve Vapor output. Do not copy `features.vapor` advice from a third-party fork into upstream unplugin-vue-components configuration.

API auto-imports do not change rendering mode: `ref` inserted from `vue` remains `ref`. Inspect that transforms apply to `.vue` script setup and to every build surface (Vite app, Storybook, Vitest, and package build) where the code runs. A generated declaration can hide a missing transform until runtime.

## Optional icons

Prefer importing the needed icon component explicitly while verifying Vapor. `unplugin-icons`'s Vue renderer and any Vapor-specific compiler output must match the installed release. A conventional `vue3` VNode icon requires interop in a Vapor host; do not assume auto-resolution changes its runtime. Check the current documented compiler names before configuring a Vapor-specific target. Install only needed icon collections, and use a fixed icon dependency set rather than automatic package installation during builds.

Sources: [unplugin-auto-import configuration](https://github.com/unplugin/unplugin-auto-import#configuration), [component auto-imports](https://github.com/unplugin/unplugin-vue-components#readme), [component transform source](https://github.com/unplugin/unplugin-vue-components/blob/main/src/core/transforms/component.ts), [unplugin-icons](https://github.com/unplugin/unplugin-icons).
