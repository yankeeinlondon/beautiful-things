# Beautiful Things

A Vue component library authored in Vapor mode and exported as both native Vapor and traditional VDOM components. Components, stories, behavior tests, and the UnoCSS preset share one source tree.

See **[Vapor mode optionality](docs/vapor-mode-optionality.md)** for the architecture, examples, build pipeline, testing strategy, and contributor workflow.

## Development

Requires Node.js 22.18+ (22.x) or 24+, and pnpm 10.26.2. Both exports currently target the pinned Vue `3.6.0-rc.14` prerelease.

```sh
pnpm install
pnpm exec playwright install chromium
pnpm storybook           # Vapor components, port 6006
pnpm storybook:vdom      # VDOM components, port 6007
```

Both Storybooks use the same stories. Storybook's VDOM host uses Vue interop when displaying Vapor components; the native component tests exercise both renderers without interop.

## Checks and builds

```sh
pnpm test:source         # Source type checking; no build required
pnpm test                # Shared unit tests + both native component modes
pnpm test:browser        # Interop and browser smoke tests
pnpm test:story          # Stories and interactions in both modes
pnpm test:package        # Build, consumer type checks, built-package browser tests
pnpm build-storybook     # Both static Storybooks
pnpm build               # Both package variants, preset, and declarations
```

Use `pnpm test:vapor` or `pnpm test:vdom` for focused component runs. Use `pnpm test:story:vapor` or `pnpm test:story:vdom` for focused story runs.

## Package entry points

```ts
import { BtButton, BtTable, BtTablePagination } from 'beautiful-things/vapor'
// Or select the traditional renderer:
// import { BtButton, BtTable, BtTablePagination } from 'beautiful-things/vdom'

import { presetBeautifulThings } from 'beautiful-things/preset'
import 'beautiful-things/styles.css' // Existing scoped table/pagination fallback styles
```

The bare `beautiful-things` import is intentionally unassigned. Vue is a peer dependency. The UnoCSS preset and theme variables are shared between modes; configure presetWind4 and library scanning as described in the [styling example](docs/vapor-mode-optionality.md#styling).

The library aims for explicit, typed component contracts, semantic `bt-` classes, and shared behavior across rendering modes. Vue 3.5 compatibility, SSR/hydration coverage, and automated screenshot baselines are separate future work.
