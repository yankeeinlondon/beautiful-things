# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

**Beautiful Things** is a VueJS component library optimized for Vue 3.6+ **Vapor Mode**, prioritizing performance by bypassing the Virtual DOM.

See [Vapor mode optionality](docs/vapor-mode-optionality.md) for the dual-export architecture. Author one Vapor SFC per component; the shared tooling generates the VDOM variant. `pnpm test` exercises both native modes, and `pnpm storybook:vdom` selects the alternate workshop.

## Technology Stack

- **Framework:** VueJS (Vapor Mode)
- **Language:** TypeScript (strict typing required)
- **API Style:** Composition API with `<script setup>`
- **Styling Engine:** UnoCSS
- **Package Manager:** pnpm

## Core Design Mandates

### Vapor Mode First
All components must be designed for and compatible with Vue Vapor mode. This is non-negotiable.

### UnoCSS Styling Strategy

The library uses a **Semantic Internal Aliases** approach:

1. **Theme Layer:** CSS variables prefixed with `bt-` (e.g., `--bt-primary`)
2. **Shortcuts:** Semantic component aliases (e.g., `bt-btn` expands to utilities)
3. **Prefixing:** All utilities/shortcuts use `bt-` prefix to prevent conflicts
4. **Delivery:** Styles delivered via exported UnoCSS preset (`presetBeautifulThings`)
5. **Preflights:** Inject default CSS variables via preflights
6. **No Global Stylesheets:** All styling through the preset only

#### Critical UnoCSS Integration Points

Consumers must:
- Add `beautiful-things/preset` to their `uno.config.ts`
- Include library paths in `content.pipeline.include`: `/.*\/beautiful-things\/.*\.js/`
- Safelist dynamic classes in preset configuration

### Component Philosophy

- **Unstyled by Default:** Components offer headless-like flexibility with easy override capabilities
- **Wind4 Baseline:** Assume consumers use Wind4 preset for baseline utilities
- **Type Safety:** 100% TypeScript with first-class IDE autocomplete support

## Commands

```bash
# Development
pnpm install           # Install dependencies
pnpm storybook         # Start Storybook dev server on port 6006
pnpm build-storybook   # Build Storybook for production

# Testing (when configured)
pnpm test              # Run unit tests
pnpm test:browser      # Run browser and Vapor interop tests
pnpm test:story        # Run Storybook story tests
pnpm test:source       # Type-check Vue SFCs and TypeScript
```

## Key Dependencies

### Production
- **Vue 3.6.0-rc.14** - Vapor Mode support (non-negotiable requirement)
- **UnoCSS** - Atomic CSS engine for the preset-based styling system
- **VueUse** - Composition utilities (`@vueuse/core`, `@vueuse/head`)

### Development
- **Storybook 10.6.7** - Component development and documentation
- **Vitest** - Testing framework
- **TypeScript 5.9+** - Type system with strict mode
- **Vite** - Build tooling and HMR

See `docs/dependencies.md` for complete dependency list with links.

## UnoCSS Preset Architecture

The library delivers styles through an exported UnoCSS preset following the **Semantic Internal Aliases** pattern:

### Three-Layer Abstraction

1. **Theme Layer** - CSS variables as source of truth (e.g., `--bt-primary`)
2. **Shortcuts Layer** - Semantic component aliases (e.g., `bt-btn` → utility strings)
3. **Rules Layer** - Custom regex patterns for unique behaviors

### Preset Requirements

- All utilities/shortcuts must use `bt-` prefix to prevent consumer conflicts
- Theme colors should map to CSS variables: `var(--bt-primary, #fallback)`
- Dynamic classes must be added to preset's `safelist`
- Preflights should inject default CSS variable values
- Layer priority set to -1 to avoid overriding consumer utilities

### Consumer Integration

Users must configure their `uno.config.ts`:

```typescript
import { presetBeautifulThings } from 'beautiful-things/preset'

export default defineConfig({
  presets: [
    presetUno(),
    presetBeautifulThings()
  ],
  content: {
    pipeline: {
      include: [
        /.*\/beautiful-things\/.*\.js/  // Scan library's compiled JS
      ]
    }
  }
})
```

### Theming Strategy

- Use CSS variable injection via `preflights` for theme defaults
- Support dark mode through `[data-theme='dark']` or `.dark` selectors
- Allow consumer overrides without recompilation
- Avoid hardcoded colors; always use CSS variables

### Critical Implementation Details

- **No global stylesheets** - All styling delivered through preset only
- **Tree-shakable** - Unused component styles never generated
- **Scanning** - Library ships compiled `.js` files; UnoCSS extracts classes from them
- **Dynamic classes** - Must be safelisted in preset (e.g., `bt-btn-${size}`)

Reference `docs/design-strategy.md` for complete UnoCSS library patterns and starter templates.
