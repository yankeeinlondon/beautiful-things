# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

**Beautiful Things** is a Vue component library authored in Vue 3.6 **Vapor mode** and exported as both native Vapor and traditional VDOM components.

Author one Vapor SFC per component; the shared tooling generates the VDOM variant. Components, stories, behavior tests, and the UnoCSS preset share one source tree.

Read these before making non-trivial changes:

- [Vapor mode optionality](docs/vapor-mode-optionality.md): dual-export architecture, build pipeline, testing strategy, and how to add a component.
- [Style management principles](docs/style-management-principles.md): how styles are defined, themed, delivered, and verified. This is the styling direction for the library.

`docs/design-strategy.md` is historical exploration. Where it conflicts with the style management principles, the principles win.

## Technology Stack

- **Framework:** Vue `3.6.0-rc.14`, pinned exactly; it is also the exact peer dependency
- **Language:** TypeScript 7, strict
- **API Style:** Composition API with `<script setup>`
- **Styling:** UnoCSS with `presetWind4`, used as an authoring tool
- **Build and test:** Vite 8, Vitest 5, Storybook 10.6
- **Package manager:** pnpm

See `docs/dependencies.md` for the dependency list with links.

## Core Design Mandates

### Vapor first, both modes supported

Every component must work as a native Vapor component and as a VDOM component. Do not hand-maintain a second source tree. `pnpm test` runs every component spec in both modes.

### Type safety

100% TypeScript with explicit, typed component contracts and first-class IDE autocomplete.

### Styling

Follow [Style management principles](docs/style-management-principles.md). The rules that most often affect day-to-day work:

1. **Configuration model.** Apps configure components through CSS variables, component props, and themes. Documented class options and slots cover what those cannot.
2. **Tokens.** Public design values are `--bt-*` CSS variables named by purpose (`--bt-surface`, `--bt-text`, `--bt-action-bg`), not by palette step. Never hard-code colors in component styles.
3. **Component overrides.** Read them with a fallback, `var(--bt-panel-bg, var(--bt-surface))`. Do not declare a public override variable on the component root.
4. **Themes.** Light and dark are selected with `data-bt-theme` on any element. Do not key library styles on `.dark` or an unprefixed `data-theme`.
5. **Styled by default.** Components ship a default visual design. Unstyled mode is an explicit, per-component contract, not a side effect of omitting CSS.
6. **Delivery.** The target is a complete compiled stylesheet at `beautiful-things/styles.css`, with library rules inside `bt.*` cascade layers. The UnoCSS preset is an optional extra for apps that want library tokens in their own utilities.
7. **Namespacing.** Use a fixed `bt-` prefix for classes, CSS variables, data attributes, and animation names. Do not rely on a configurable prefix.
8. **No reset.** The library does not ship or assume a CSS reset, and does not style elements it does not own.
9. **Variant classes.** Write complete class names in a lookup object. Do not build class names by string interpolation, and do not put regular expressions in an UnoCSS `safelist`; only strings are valid there.

### Current state of styling

The implementation has not caught up with the principles. Do not treat existing code as precedent; see section 16 of the principles document for the full list. In particular:

- `dist/*/styles.css` contains only scoped table and pagination rules with hard-coded colors.
- `src/preset/index.ts` still carries unprefixed theme keys, a `prefix` option, `[data-theme='dark']` defaults, and shortcuts that duplicate the scoped rules.
- Storybook switches themes with `data-theme` and loads two resets.

When touching these areas, move them toward the principles and do not extend the old patterns.

## Commands

```bash
# Development
pnpm install
pnpm storybook           # Vapor components, port 6006
pnpm storybook:vdom      # VDOM components, port 6007

# Checks
pnpm test:source         # Type-check Vue SFCs and TypeScript; no build required
pnpm test                # Unit tests plus component specs in both modes
pnpm test:vapor          # Component specs, Vapor only
pnpm test:vdom           # Component specs, VDOM only
pnpm test:browser        # Interop and browser smoke tests
pnpm test:story          # Stories and interactions in both modes
pnpm test:package        # Build, consumer type checks, built-package tests

# Builds
pnpm build               # Both package variants, preset, and declarations
pnpm build-storybook     # Both static Storybooks
```

## Package entry points

```ts
import { BtButton, BtTable, BtTablePagination } from 'beautiful-things/vapor'
// or 'beautiful-things/vdom' for the traditional renderer

import 'beautiful-things/styles.css'
import { presetBeautifulThings } from 'beautiful-things/preset' // optional
```

The bare `beautiful-things` import is intentionally unassigned. The package is ESM only. `vue` is a peer dependency and `unocss` is an optional peer.

## Repository layout

- `src/components/<name>/`: one Vapor SFC per component with its stories and specs
- `src/preset/`: the UnoCSS preset
- `src/index.ts`: public exports
- `tooling/`: rendering-mode selection, library build, declaration generation
- `tests/`: interop, package, and fixture tests
- `docs/`: architecture and styling documents
