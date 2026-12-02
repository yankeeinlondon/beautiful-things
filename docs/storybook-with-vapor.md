# Storybook and Vue Vapor Mode

The complete architecture and examples live in [Vapor mode optionality](vapor-mode-optionality.md). This page summarizes the Storybook integration.

## Select a rendering mode

```sh
pnpm storybook             # Vapor components, port 6006
pnpm storybook:vdom        # VDOM components, port 6007
pnpm test:story            # Story tests in both modes
pnpm build-storybook       # Static output for both modes
```

Both commands load the same stories. `tooling/run-mode.mjs` selects `BT_RENDER_MODE`; `vite.config.ts` consumes the shared mode configuration and Storybook inherits it. Outputs live in `storybook-static/vapor` and `storybook-static/vdom`.

All library components are authored with `<script setup vapor>`. The VDOM build removes the marker before Vue compilation. Source files are never rewritten.

## Host rendering and native tests

Storybook's Vue renderer creates a VDOM application. `.storybook/preview.ts` installs `vaporInteropPlugin` only when displaying Vapor components. This validates the Storybook interop boundary, while `pnpm test` runs the same component specs in native Vapor and native VDOM Chromium hosts without that plugin.

`vitest.storybook.config.ts` runs stories through `storybookTest()` in headless Chromium. The Storybook Vitest addon applies the preview and addon annotations automatically. `pnpm test:story` runs it in separate processes for both modes. The addon in an already running Storybook uses that Storybook's selected mode.

Automated interaction checks do not compare screenshots. See the [visual testing section](vapor-mode-optionality.md#automated-story-and-visual-testing) for the current boundary and the proposed screenshot matrix.

## Toolchain ownership

The project pins Vue `3.6.0-rc.17` and uses `@vitejs/plugin-vue` `6.1.0`.

- `vite.config.ts` owns the development Vue and UnoCSS plugins. Avoid registering duplicate copies in Storybook.
- `tooling/rendering-mode.ts` imports the SFC TypeScript registration bridge before compilation.
- Storybook 11 generates Vue component metadata on the server using the `typescript` alias for TypeScript 6. The `@typescript/native` alias supplies TypeScript 7 for `tsc`.
- `scripts/register-sfc-ts.cjs` and `.pnpmfile.cjs` supply the TypeScript 5.9 compiler API to Vue tools.
- The package is ESM; the pnpm hook and SFC registration helper remain CommonJS.

## Storybook dependencies and bundle sizes

Storybook Docs uses React internally even for Vue stories. `react` and `react-dom` are explicit development dependencies; they are not library runtime dependencies.

The Storybook-only `viteFinal` configuration separates Docs, React, and the preview runtime with Rolldown code splitting. The upstream preview runtime and axe-core contain large prebuilt modules, so Storybook uses a local 900 kB chunk warning budget. Library builds retain Vite's default budget.

See [Storybook's Vue/Vite documentation](https://storybook.js.org/docs/11/get-started/frameworks/vue3-vite) and [Vue's release notes](https://github.com/vuejs/core/releases/tag/v3.6.0-rc.17) for upstream context.
