# Vapor mode optionality

Beautiful Things is authored **Vapor first** and distributed in two rendering modes. Each component has one source implementation, one collection of Storybook stories, and one behavioral test suite. The tooling compiles that source into either native Vapor or traditional Vue Virtual DOM (VDOM) components.

The rendering mode is a **compile-time choice**. Consumers choose it through a package entry point; contributors choose it through the development and test commands. Changing a runtime flag cannot turn an already compiled VDOM component into a Vapor component.

| If you are… | You choose the mode with… | Start at |
| --- | --- | --- |
| Consuming the package | The import path: `beautiful-things/vapor` or `beautiful-things/vdom` | [Using the package](#using-the-package) |
| Developing a component | `pnpm storybook` (Vapor) or `pnpm storybook:vdom` | [Storybook in both modes](#storybook-in-both-modes) |
| Testing a component | Nothing: `pnpm test` runs every component spec in both modes | [Vitest in both modes](#vitest-in-both-modes) |
| Adding a component | Nothing: author one Vapor SFC | [Adding a component](#adding-a-component) |

## Contents

- [Goals and compatibility](#goals-and-compatibility)
- [Repository organization](#repository-organization)
- [How mode selection works](#how-mode-selection-works)
- [Using the package](#using-the-package)
- [Storybook in both modes](#storybook-in-both-modes)
- [Vitest in both modes](#vitest-in-both-modes)
- [Building and checking the package](#building-and-checking-the-package)
- [Adding a component](#adding-a-component)
- [Authoring constraints](#authoring-constraints)
- [Troubleshooting](#troubleshooting)
- [Current boundaries and future work](#current-boundaries-and-future-work)

## Goals and compatibility

The organization serves four goals:

1. Keep component behavior and public contracts consistent across modes.
2. Make Vapor the default authoring and Storybook experience.
3. Exercise both native renderers in component tests, with mixed-renderer behavior tested separately.
4. Produce explicit package exports without duplicating hand-maintained source trees.

Both exports currently target the repository's pinned **Vue `3.6.0-rc.14`**. The peer dependency is that exact version, not a range, so a consumer on any other Vue release (including a later release candidate) gets a peer warning. Vapor's compiled output and runtime helpers can change between release candidates, which is why the pin is exact; widen it once Vue 3.6 is stable. The VDOM export does not currently promise Vue 3.5 compatibility. Supporting an older runtime would require its own compiler/runtime compatibility checks and test matrix.

The package is ESM only. The library builds externalize `vue` (a peer dependency, supplied by the application) and `papaparse` (a regular dependency, used by the table's CSV/TSV parsing). UnoCSS is an optional peer: it is required when using the preset, but importing components alone does not import UnoCSS.

Building and testing require Node `^22.18.0 || >=24.0.0` (the `engines` field). The configuration files import TypeScript modules by their `.ts` extension, and declaration generation runs through Node's type stripping.

There is deliberately no bare `beautiful-things` export yet. Use `/vapor` or `/vdom`; this keeps the choice visible while the library is young.

## Repository organization

```text
src/
  index.ts                         # Shared list of component and type exports
  components/
    button/
      BtButton.vue                 # Vapor-first implementation
      BtButton.spec.ts             # Runs against both native modes
      BtButton.stories.ts          # Runs in both Storybooks
    table/
      BtTable.vue
      BtTablePagination.vue
      BtTable.types.ts
      ...
  composables/                     # Renderer-independent behavior and unit tests
  preset/
    index.ts                       # Shared UnoCSS preset

tooling/
  rendering-mode.ts                # Mode validation and scoped source transform
  rendering-mode.spec.ts           # Transform boundary checks
  vitest-projects.ts               # Native component project factory
  library-build.ts                 # Vite library build configuration
  declarations.ts                  # Declaration generation for both targets
  run-mode.mjs                     # Cross-platform launcher for Storybook and story tests

scripts/
  register-sfc-ts.cjs              # TypeScript API bridge for the SFC compiler

.storybook/
  main.ts                          # Shared stories, addons, and Vite integration
  preview.ts                       # Shared styles/themes; conditional interop

tests/
  support/
    ComponentHost.vue              # Native host compiled in the selected mode
    mount.ts                       # DOM queries, reactive props, cleanup
  fixtures/
    rendering/                     # Shared SFC fixtures for scoped/named slots
    table-data.ts
  interop/                         # Explicit mixed-mode fixtures and browser tests
  package/                         # Tests and type checks using built exports
  storybook.setup.ts               # Applies the Storybook preview to story tests

vite.config.ts                     # Development config; Storybook inherits it
vitest.config.ts                   # Unit + both native component projects
vitest.storybook.config.ts         # Stories for the selected mode
vitest.browser.config.ts           # Interop/browser smoke tests
vitest.package.config.ts           # Both built package targets

dist/                             # Generated, never hand-edited
  vapor/
  vdom/
  preset/

storybook-static/                 # Generated visual workshops
  vapor/
  vdom/
```

Keep files organized by feature. Do not introduce parallel `src/vapor/components` and `src/vdom/components` directories. A change to a button's behavior belongs in its one implementation.

## How mode selection works

`tooling/rendering-mode.ts` is the shared policy used by Vite, library builds, and Vitest component projects. It exports:

- `renderingMode()`: validates a mode name, rejecting anything other than `vapor` or `vdom`. Without an argument it reads `BT_RENDER_MODE`, defaulting to `vapor`.
- `sourceForMode()`: preserves Vapor source or removes top-level Vapor markers for VDOM compilation.
- `renderingModePlugin()`: applies that transformation before the Vue plugin.
- `modeConfiguration()`: supplies the mode plugin, a mode-specific Vite cache directory, and the `__BT_RENDER_MODE__` compile-time constant.

Each tool passes the mode in its own way:

| Tool | Where the mode comes from |
| --- | --- |
| Storybook dev/build, story tests | `BT_RENDER_MODE`, set by `tooling/run-mode.mjs` |
| Component and package tests | Hard-coded per Vitest project (`componentProject('vapor')`, `componentProject('vdom')`) |
| Library builds | Vite's `--mode vapor` or `--mode vdom`; `BT_RENDER_MODE` is ignored |
| Declarations | Both modes, always |

A mistyped mode fails immediately rather than silently falling back to Vapor.

### Why the marker is removed rather than added

Vapor supports a subset of Vue's features, so a component that works in Vapor is expected to work once compiled for VDOM, while the reverse does not hold. Authoring in Vapor and deriving VDOM therefore keeps the stricter target as the source of truth. The alternatives were rejected for these reasons:

- **Two source trees** drift, and double every behavior change.
- **Unmarked sources forced into Vapor** with the plugin's `features.vapor` option would hide which components are Vapor-safe, and that option cannot turn a marked component back into VDOM.
- **A runtime switch** cannot exist, because the two compilers emit different code.

Author components explicitly:

```vue
<script setup vapor lang="ts">
defineProps<{ label: string }>()
</script>

<template>
  <button>{{ label }}</button>
</template>
```

For the Vapor target, this source passes unchanged to Vue's compiler. For the VDOM target, the transform removes the SFC's `vapor` attribute before compilation. It uses the parsed SFC blocks to locate markers and replaces their characters with spaces to preserve source positions. It preserves quoted attribute values and newlines, and retains setup semantics for Vue's `<script vapor>` shorthand. It does not remove occurrences of the word `vapor` from component logic or ordinary DOM elements. The repository convention remains the explicit `<script setup vapor>` form.

Setting `vue({ features: { vapor: false } })` alone would not suffice: the plugin checks the SFC's own marker first and consults `features.vapor` only for unmarked files, so the option can force Vapor on but never off. See the [Vue plugin's mode-selection implementation](https://github.com/vitejs/vite-plugin-vue/blob/main/packages/plugin-vue/src/utils/vapor.ts).

The Vite transform is intentionally restricted to:

- `src/components/**/*.vue`
- `tests/fixtures/rendering/**/*.vue`
- `tests/support/**/*.vue`

It does not transform dependencies, Storybook internals, or `tests/interop` fixtures. Vue style/template subrequests are also left to the Vue plugin. The parent and nested library components are compiled consistently because every library SFC passes through the same transform.

New library components must retain the Vapor marker. The Vapor build does not silently force arbitrary unmarked components into Vapor. Shared component tests assert the selected runtime marker on the component and its host, catching accidental mode drift.

### Tool ownership

The shared helper supplies the mode transform; each environment retains ownership of its Vue plugin. `vite.config.ts` registers Vue and UnoCSS for development, and Storybook inherits it. Vitest project factories configure their own plugin instances. Avoid adding another Vue or UnoCSS plugin to Storybook's `viteFinal` merely to select a rendering mode.

The shared module imports `scripts/register-sfc-ts.cjs`. This preserves the existing TypeScript compiler API bridge needed for imported SFC prop types. The workspace uses TypeScript 7 while Vue tooling receives the TypeScript 5.9 API through `.pnpmfile.cjs`; do not remove this bridge as part of mode selection.

## Using the package

### Native Vapor application

```vue
<!-- App.vue -->
<script setup vapor lang="ts">
import { BtButton, BtTable } from 'beautiful-things/vapor'

const rows = [{ id: 1, name: 'Ada' }]
</script>

<template>
  <BtButton label="Save" />
  <BtTable :data="rows" />
</template>
```

```ts
// main.ts
import { createVaporApp } from 'vue'
import App from './App.vue'

createVaporApp(App).mount('#app')
```

The table and its pagination dependency are both native Vapor in this export. Interop is unnecessary when the entire application subtree uses Vapor-compatible dependencies.

### Traditional VDOM application

```vue
<script setup lang="ts">
import { BtButton, BtTable } from 'beautiful-things/vdom'

const rows = [{ id: 1, name: 'Ada' }]
</script>

<template>
  <BtButton label="Save" />
  <BtTable :data="rows" />
</template>
```

```ts
import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')
```

Both paths export the same component names and domain types. For example:

```ts
import type { ColumnDefinition, BtTableProps } from 'beautiful-things/vapor'
// The same domain types are available from beautiful-things/vdom.
```

### Mixed applications

When a VDOM host renders Vapor components, or a Vapor host renders VDOM components, install Vue's interop plugin:

```ts
import { createApp, vaporInteropPlugin } from 'vue'
import App from './App.vue'

createApp(App).use(vaporInteropPlugin).mount('#app')
```

The equivalent `.use(vaporInteropPlugin)` applies to `createVaporApp`.

| Application | Import | Interop plugin |
| --- | --- | --- |
| `createVaporApp`, all components Vapor | `/vapor` | Not needed |
| `createApp` | `/vdom` | Not needed |
| `createApp` | `/vapor` | Required |
| `createVaporApp` | `/vdom` | Required |
| `createVaporApp` with any VDOM dependency, including render-function or JSX components | `/vapor` | Required for that dependency |

Prefer the export that matches the application. Interop is for migration and for dependencies you do not control:

- Mixed applications include both rendering runtimes, which gives back the bundle-size benefit of Vapor.
- Vue describes interop as not yet covering every edge case, and recommends keeping each rendering mode to distinct regions of an application rather than interleaving them.
- Selecting `/vapor` does not by itself guarantee that an application's entire dependency graph can omit VDOM.
- Do not import both exports into one application. They are separate compilations of the same components, so the code ships twice and the two copies share no component identity.

See [Vue's interop guidance](https://github.com/vuejs/core/releases/tag/v3.6.0-rc.1).

### Styling

The UnoCSS preset is shared between modes:

```ts
// uno.config.ts in a consuming application
import { defineConfig, presetWind4 } from 'unocss'
import { presetBeautifulThings } from 'beautiful-things/preset'

export default defineConfig({
  presets: [presetWind4(), presetBeautifulThings()],
  content: {
    pipeline: {
      include: [
        /\.(vue|svelte|[jt]sx|mdx?|html)($|\?)/,
        /.*\/beautiful-things\/.*\.js/,
      ],
    },
  },
})
```

Keep the application's UnoCSS Vite integration and `virtual:uno.css` import. Both library builds retain the same semantic classes, `bt-` theme variables, and preset configuration.

The second `include` pattern matches the library's compiled JavaScript by its installed path. No test in this repository installs the package into a separate application, so that scanning step is unverified here. In particular, Vite's development server may pre-bundle the package to a path that no longer contains `/beautiful-things/`; if utility classes are missing in development but present in a production build, check that first.

The existing table and pagination also contain scoped fallback styles. Library mode extracts those into CSS rather than automatically injecting them. To preserve those existing styles in a packaged consumer, import:

```ts
import 'beautiful-things/styles.css'
```

This is the extracted component CSS, not a generated bundle of all UnoCSS utilities. It does not replace the preset. The CSS export currently points at the Vapor build; the library Vue plugin uses `componentIdGenerator: 'filepath'`, making scope IDs independent of the removed marker. Declaration generation also checks that the two CSS files are byte-identical, and package tests check the styles in both modes. Any future change to SFC identity or style compilation must preserve that equivalence or introduce mode-specific CSS exports. Consolidating the legacy fallbacks into the preset is a separate styling task.

## Storybook in both modes

Use one set of CSF stories for both compilers:

| Command | Components | Port/output |
| --- | --- | --- |
| `pnpm storybook` | Vapor | `6006` |
| `pnpm storybook:vapor` | Vapor | `6006` |
| `pnpm storybook:vdom` | VDOM | `6007` |
| `pnpm build-storybook:vapor` | Vapor | `storybook-static/vapor` |
| `pnpm build-storybook:vdom` | VDOM | `storybook-static/vdom` |
| `pnpm build-storybook` | Both, sequentially | Both output directories |

If a default port is occupied, pass an override, for example `pnpm storybook:vapor --port 6016`.

The launcher sets `BT_RENDER_MODE` for the child process. Separate ports allow both workshops to run simultaneously. Open the same story in each to compare layout, themes, controls, and interactions. The launcher prints the selected mode before Storybook starts, and every story carries it as `parameters.renderingMode`; changing modes means starting the corresponding command.

Storybook replaces Vite's `cacheDir` with its own directory under `node_modules/.cache/storybook`, so the mode-specific cache from `modeConfiguration()` applies to Vitest, not to the workshops. That cache holds pre-bundled dependencies, which do not differ by mode; library SFCs are compiled on request by the mode's own server.

For example, the `Click` story in `BtButton.stories.ts` exercises a native button click in both workshops:

```ts
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, fn } from 'storybook/test'
import BtButton from './BtButton.vue'

type Args = { label: string; onClick?: () => void }
const meta = {
  title: 'Components/BtButton',
  // Storybook's host types describe VDOM; preview setup enables Vapor interop.
  component: BtButton as unknown as Meta<Args>['component'],
} satisfies Meta<Args>
export default meta

type Story = StoryObj<Args>
export const Click: Story = {
  args: { label: 'Save', onClick: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}
```

### What Vapor Storybook verifies

Storybook's Vue renderer creates a VDOM application. In Vapor mode, `.storybook/preview.ts` installs `vaporInteropPlugin`, while the imported library components compile to Vapor. In VDOM mode, the plugin is not installed.

Thus Vapor Storybook exercises **Vapor components inside Storybook's VDOM host**, including slots that cross that boundary. It is useful for visual inspection, controls, accessibility, and interactions, but it does not prove native Vapor execution without interop. The native component projects below provide that coverage.

### Automated story and visual testing

```sh
pnpm test:story          # Both modes, in separate processes
pnpm test:story:vapor    # Vapor components in the Storybook host
pnpm test:story:vdom     # VDOM components in the Storybook host
```

`vitest.storybook.config.ts` names the active project `stories-vapor` or `stories-vdom`. Separate processes ensure the addon and its loaded Storybook configuration receive the correct environment. The tests run in headless Chromium and do not require a separately running Storybook server. See the [Storybook Vitest addon documentation](https://storybook.js.org/docs/writing-tests/integrations/vitest-addon).

The repository currently provides visual inspection and automated story behavior checks. **Automated screenshot comparison baselines are not configured by this change.** When adding them, build/capture both modes with identical stories, viewport, theme, fonts, and deterministic data. Keep regression baselines identifiable by mode; optionally add cross-mode comparisons for stories expected to render identically. Interaction assertions alone do not detect pixel regressions. See [Storybook visual testing](https://storybook.js.org/docs/writing-tests/visual-testing).

## Vitest in both modes

The default suite has three projects:

| Project | Tests | Host |
| --- | --- | --- |
| `unit` | Composables and tooling | Node, once |
| `components-vapor` | `src/components/**/*.spec.ts` | Chromium, native `createVaporApp` |
| `components-vdom` | The same component specs | Chromium, native `createApp` |

```sh
pnpm test                        # All three projects
pnpm test:unit                   # Shared logic only
pnpm test:vapor                  # Native Vapor components
pnpm test:vdom                   # Native VDOM components
pnpm test:watch                  # Watch the project matrix
pnpm exec vitest --project components-vapor
```

Vitest [projects](https://vitest.dev/guide/projects) supply isolated configurations for the shared specs. Both component projects use real Chromium DOM behavior, so the test matrix compares renderers in the same browser environment.

### A shared component test

```ts
import { expect, it, vi } from 'vitest'
import BtButton from './BtButton.vue'
import { mount } from '../../../tests/support/mount'

it('updates its label and forwards clicks', async () => {
  const onClick = vi.fn()
  const view = mount(BtButton, { props: { label: 'Save', onClick } })

  expect(view.find('button').text()).toBe('Save')
  await view.setProps({ label: 'Saved' })
  expect(view.find('button').text()).toBe('Saved')

  await view.find('button').trigger('click')
  expect(onClick).toHaveBeenCalledOnce()
})
```

The helper uses a compiled SFC host and the native app factory for the selected project. It does **not** install the interop plugin. It checks the runtime mode of both the component and its host. Props live in a shallow reactive object so replacement updates flow through the host in both renderers. Every mount is unmounted and its container removed after the test.

The small `DOMView` interface supports DOM queries, text, attributes, and event triggering. It is not an emulation of Vue Test Utils: it exposes no `wrapper.vm`, VNodes, or component instance tree. Native listener spies are preferred for new event assertions. Existing cases can explicitly request event recording:

```ts
const view = mount(BtTablePagination, {
  props: { currentPage: 1, totalPages: 3 },
  events: ['page-change'],
})
await view.findAll('button')[1].trigger('click')
expect(view.emitted('page-change')?.[0]).toEqual([2])
```

### Slots and stateful hosts

Create an SFC under `tests/fixtures/rendering` for named/scoped slots, models, or parent state. The fixture is compiled in the same mode as the component, and `mount` asserts that. A host receives the reactive props as `componentProps` and binds them to the component it wraps. The existing `TableCellHost.vue` is a typical example:

```vue
<!-- tests/fixtures/rendering/TableCellHost.vue -->
<script setup vapor lang="ts">
import Target from '../../../src/components/table/BtTable.vue'
defineProps<{ componentProps: Record<string, any> }>()
</script>

<template>
  <Target v-bind="componentProps">
    <template #cell="{ value }">
      <span class="custom-cell">{{ value }}</span>
    </template>
  </Target>
</template>
```

```ts
import TableCellHost from '../../../tests/fixtures/rendering/TableCellHost.vue'

const view = mount(BtTable, {
  props: { data: [{ id: 1, name: 'Ada' }] },
  host: TableCellHost,
})
// The first cell is the `id` column.
expect(view.find('.custom-cell').text()).toBe('1')
await view.setProps({ data: [{ id: 2, name: 'Grace' }] })
expect(view.find('.custom-cell').text()).toBe('2')
```

The fixture must sit under `tests/fixtures/rendering` and keep its `vapor` marker. Elsewhere the transform does not reach it, so it stays Vapor in the VDOM project and the mount fails its mode assertion.

Test slot payloads through rendered DOM. Avoid slot factories that return VNodes in native Vapor tests, and do not invoke a slot just to inspect its output.

### Interop checks

`pnpm test:browser` runs the separate browser configuration, which has no mode transform, so every fixture keeps its authored mode. `tests/interop` covers:

- a Vapor application rendering the three library components next to a VDOM child, with the interop plugin;
- a VDOM application rendering a Vapor component and passing it a slot from a render function, with the interop plugin;
- a Vapor component and `BtButton` in a Vapor application without the plugin, as a smoke check.

The library components are only ever Vapor in this suite. A VDOM-compiled library component inside a Vapor application is not tested anywhere.

Interop is a separate promise from native execution. Do not install the interop plugin globally in the native test harness to make a failing dependency pass.

## Building and checking the package

```sh
pnpm build
```

The build runs:

1. `build:vapor`: compile `src/index.ts` and its component graph into `dist/vapor`.
2. `build:vdom`: compile the same graph with top-level Vapor markers removed into `dist/vdom`.
3. `build:preset`: build the shared UnoCSS entry into `dist/preset`.
4. `build:types`: emit declarations for both component targets and the preset.

Only `dist` is included in the package's file allowlist. The export map selects matching JavaScript and declarations:

| Import | JavaScript | Declarations |
| --- | --- | --- |
| `beautiful-things/vapor` | `dist/vapor/index.js` | `dist/vapor/index.d.ts` |
| `beautiful-things/vdom` | `dist/vdom/index.js` | `dist/vdom/index.d.ts` |
| `beautiful-things/preset` | `dist/preset/index.js` | `dist/preset/index.d.ts` |
| `beautiful-things/styles.css` | `dist/vapor/styles.css` | Not applicable |

Declarations are generated from temporary, mode-adjusted copies under `.build-types`, using the same marker-removal function as JavaScript compilation. The original sources are never rewritten. Staged stories and specs are excluded, and staging is removed even if declaration generation fails. Domain types remain shared in source; generated component signatures follow the installed Vue language tools for each target.

Run the built-package contract checks with:

```sh
pnpm test:package
```

This rebuilds the package, type-checks `tests/package` against the real export map, and mounts both built variants in their native browser hosts. It checks export names, button prop updates, table pagination across the nested dependency, and emitted events. Consumer SFCs check component props and generic table slots. These checks supplement source tests; they catch errors introduced by packaging and declaration resolution.

The ordinary `pnpm test:source` excludes package-consumer fixtures so it works before `dist` exists. Package fixtures are checked separately through `tsconfig.package.json` after a build.

### What each suite proves

No single suite covers every promise. Use this table to decide which command a change needs, and to see what a green run does not tell you.

| Command | Components compiled as | Host application | Interop plugin | Tests source or build | Establishes |
| --- | --- | --- | --- | --- | --- |
| `pnpm test:source` | Not compiled | None | None | Source | Types in SFCs, tests, and tooling |
| `pnpm test:unit` | Not compiled | None (Node) | None | Source | Composables and the marker transform |
| `pnpm test:vapor` | Vapor | `createVaporApp` | No | Source | Components run natively in Vapor |
| `pnpm test:vdom` | VDOM | `createApp` | No | Source | The derived VDOM components behave the same |
| `pnpm test:story:vapor` | Vapor | Storybook's `createApp` | Yes | Source | Stories and interactions; Vapor inside a VDOM host |
| `pnpm test:story:vdom` | VDOM | Storybook's `createApp` | No | Source | Stories and interactions in VDOM |
| `pnpm test:browser` | Vapor | Both | Where mixed | Source | Mixed-renderer composition |
| `pnpm test:package` | Both | Matching native host | No | Build | The export map, declarations, and extracted CSS |

Not covered by any suite: pixels, server rendering, a VDOM library component inside a Vapor application, and installation into a separate application.

### Recommended verification sequence

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm test:source
pnpm test
pnpm test:browser
pnpm test:story
pnpm test:package
pnpm build-storybook
```

Linux CI may also need Playwright system dependencies (`pnpm exec playwright install --with-deps chromium`). The commands above define the checks; a hosted CI workflow is not installed by this organization change.

## Adding a component

1. Create its feature directory under `src/components`.
2. Author `<script setup vapor lang="ts">` and ordinary declarative templates.
3. Keep reusable, renderer-independent logic in composables. Add public domain types when they improve the component contract.
4. Export the component once from `src/index.ts`. Both package targets consume that entry.
5. Add one `*.stories.ts` file with relevant states and interactions.
6. Add one `*.spec.ts` file using the shared native mount helper. Both component projects discover it automatically.
7. Add SFC fixtures for composition or slots. Reserve `tests/interop` for intentionally mixed rendering.
8. Run both native modes and both story modes. For new export shapes or generic APIs, extend package consumer checks.

Use state examples that reveal real behavior: empty/loading/error states, long text, disabled controls, prop replacement, slot updates, emitted payloads, and cleanup where the component owns effects or listeners.

## Authoring constraints

Shared source works when the public feature is supported by both renderers. Follow these rules:

- Use `<script setup>` or a template-only SFC. Vapor does not support the Options API, and a render-function or JSX component is always a VDOM component.
- Prefer explicit imports, template rendering, and data-driven composition.
- Do not inspect slot VNodes or depend on `getCurrentInstance()`, which returns `null` in a Vapor component.
- Do not read `$el`, `$props`, `$attrs`, `$slots`, or `$refs` from a template ref to a component; Vapor does not expose them.
- Do not use `v-memo`, `@vue:` per-element lifecycle events, or `app.config.globalProperties`. Vapor supports none of them.
- Expose deliberate imperative APIs with `defineExpose` when necessary.
- Use stable item identities for stateful lists; test reorder/removal where applicable.
- Keep renderer-specific custom directives or APIs behind small, explicit internal adapters. A Vapor directive receives its value as a reactive getter and may return a cleanup function, while a VDOM directive is an object of lifecycle hooks; marker removal alone cannot adapt one to the other.
- Avoid Vapor-only template features in shared components unless the build has an explicit counterpart and both behaviors are tested.
- Keep third-party renderer dependencies visible. A VDOM-only dependency inside a Vapor export requires interop and changes the native compatibility promise.
- Keep styles and public props/events/slot payloads aligned between exports. Do not branch ordinary product behavior on `__BT_RENDER_MODE__`.

The goal is equivalent observable behavior, not identical compiler output, component instances, or DOM comment nodes. See [Vue's Vapor feature compatibility notes](https://github.com/vuejs/core/releases/tag/v3.6.0-rc.1).

## Troubleshooting

| Symptom | Check |
| --- | --- |
| A native mount fails its mode assertion | Confirm the SFC has a Vapor marker and lives inside the transform's intended roots; verify the selected project. |
| A VDOM build still contains Vapor components | Do not rely on `features.vapor: false`; ensure the pre-transform runs before Vue and nested SFCs are included. |
| Storybook works but native Vapor fails | Storybook has interop in Vapor mode. Inspect dependencies and slot factories for VDOM assumptions. |
| Slot tests require VNodes or `wrapper.vm` | Express the composition in an SFC fixture and assert DOM or public listener payloads. |
| Imported prop types fail compilation | Preserve `register-sfc-ts.cjs` and the `.pnpmfile.cjs` TypeScript API bridge. |
| One Storybook appears to use stale output | Verify ports and startup mode; stop and restart the intended process. Storybook's Vite cache lives under `node_modules/.cache/storybook`; the mode-specific Vitest caches live under `node_modules/.vite`. |
| A library build produced the wrong mode | Library builds take the mode from `--mode`, not from `BT_RENDER_MODE`. Use `pnpm build:vapor` or `pnpm build:vdom`. |
| A consumer sees a Vue peer dependency warning | The peer is pinned to the exact release candidate. Install that version, or widen the pin deliberately and rerun the full verification sequence. |
| Package imports fail before building | Run `pnpm build`; package exports intentionally point to generated artifacts. |
| Packaged table styles differ from Storybook | Check the UnoCSS preset/scanning and the optional extracted `styles.css` import. Storybook loads SFC styles directly. |
| Chromium cannot launch in a fresh environment | Install Playwright Chromium and, on Linux, its system dependencies. |

## Current boundaries and future work

The current setup implements dual builds, dual Storybook startup/builds, native component tests in both modes, story tests in both modes, and built-package smoke/type checks. All three existing library components are authored as Vapor SFCs.

The following are separate commitments:

- Vue 3.5 compatibility for the VDOM export.
- Moving off the exact release-candidate pin. Each Vue upgrade is a full rerun of the verification sequence, because Vapor's compiled output is not yet stable across releases; replace the pin with a range once Vue 3.6 is released as stable.
- A consumer fixture: a separate application that installs the packed tarball, to verify UnoCSS scanning of the compiled JavaScript, the export map as an installed dependency, and the peer ranges. `tests/package` resolves the exports from inside this repository, which does not exercise installation.
- An interop test for a VDOM-compiled library component inside a Vapor application.
- Pruning runtime dependencies. `@vueuse/core`, `@vueuse/head`, and `inferred-types` are declared as dependencies but not imported by `src`, so consumers install them without using them.
- SSR builds and hydration parity tests; the current package build targets client rendering.
- Automated visual regression baselines and hosted visual review.
- A live Storybook toolbar that loads both compiled variants.
- Application-level bundle-size guarantees or performance benchmarks.
- Consolidation of legacy scoped table styles into the UnoCSS preset.

Before claiming a consumer is entirely free of VDOM, inspect that consumer's production dependency graph. Native library tests establish that these components can run without interop; they do not establish the rendering mode of every dependency in a consuming application.
