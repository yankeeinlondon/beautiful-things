---
name: vue
description: Build and review Vue 3 components and applications using TypeScript, Composition API, and Vapor mode. Covers composables, VueUse, Pinia, Vue Router, Vue I18n, and Vue auto-import tooling.
metadata:
  verified: "2026-11-11"
  vue-baseline: "3.6.0-rc.14"
---

# Vue development

Use Composition API and TypeScript with `<script setup>`. This repository targets Vapor first: author new library components with `<script setup vapor lang="ts">`. Use a VDOM Composition API wrapper only where a dependency requires interop. Options API is outside this project's conventions.

## Start with the actual environment

Read the relevant project instructions, `package.json`, lockfile, and Vite/test configuration before changing code. The verified baseline is Vue **3.6.0-rc.14** (October 30, 2026), still a prerelease. Do not replace it with the stable npm tag or assume a later RC exists. For upgrades, recheck [Vue releases](https://github.com/vuejs/core/releases) and the [RC changelog](https://github.com/vuejs/core/blob/minor/CHANGELOG.md), then align compiler/runtime packages to the same version.

Keep imports explicit in library code and examples unless auto-import tooling is configured. Composition API does not by itself make a dependency Vapor-compatible: check instance access, VNodes, render functions, directives, and generated code.

## Read only the relevant references

| Task | Reference |
| --- | --- |
| Props, models, slots, refs, emits, component contracts | [Composition API](composition-api.md) |
| Reactive inputs, watchers, async work, effect cleanup, SSR | [Composables](composables.md) |
| Any Vapor implementation, conversion, interop, directive or rendering issue | [Vapor mode](vapor-mode.md) |
| Browser utilities, storage, DOM targets, VueUse compatibility | [VueUse](vueuse.md) |
| Shared application state, setup stores, store tests, SSR | [Pinia](pinia.md) |
| Navigation, typed/file routes, unplugin-vue-router migration | [Routing](routing.md) |
| Localization, locale loading, global/local scope, Vapor integration | [Vue I18n](i18n.md) |
| unplugin-auto-import, unplugin-vue-components, optional icons | [Build transforms](unplugin.md) |
| Existing Headless UI usage or accessible component boundaries | [Headless UI](headless-ui.md) |

These references contain dated primary sources. Distinguish verified runtime behavior, source-based inference, and untested integrations when reporting compatibility. Check release-specific APIs again when the installed versions differ.

## Implementation defaults

- Use refs for replaceable state and computed values for derivation. Keep props readonly; emit changes or use `defineModel` for a declared model contract.
- Pass getters or refs across composable boundaries; do not pass snapshots accidentally. Dispose side effects with their owning effect scope.
- Give list items stable identity keys. Render slots through templates; avoid inspecting or invoking Vapor slots to discover their contents.
- Expose a small typed API with `defineExpose` when imperative access is needed. Use typed injection keys for shared services.
- Keep library components usable without app-level Pinia, Router, or I18n installation: accept data, labels, and callbacks through component contracts.
- Preserve this repository's UnoCSS preset and `bt-` styling conventions; external examples are not a reason to add Tailwind.

## Verify the changed behavior

Use `pnpm test:source` for SFC/TypeScript checking and targeted unit tests for composables. For Vapor, run relevant real-browser cases via `pnpm test:browser`; assert rendered DOM, updates, events, cleanup, and slots. Check both pure Vapor and mixed rendering when the component supports both. A VDOM wrapper test alone does not establish native Vapor support. Exercise hydration only where SSR is part of the actual feature.

Before claiming an integration is pure Vapor, inspect its production output/dependency graph for VDOM imports as well as testing its DOM behavior. Report any integration that was researched but not executed.
