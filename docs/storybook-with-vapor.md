# Storybook and Vue Vapor Mode

The project pins Vue `3.6.0-rc.14` and uses `@vitejs/plugin-vue` `6.0.10`. Vue 3.6 is still a release candidate; the stable 3.5 line does not include Vapor.

`BtButton` compiles with `<script setup vapor>`. `BtTable` and its pagination component currently compile to VDOM and work through interop inside a Vapor app. Upgrading Vue does not automatically convert existing components to Vapor.

Storybook uses a VDOM Vue application. `.storybook/preview.ts` registers `vaporInteropPlugin` so it can render Vapor components alongside VDOM stories. A consumer mixing either kind of component must register the plugin too:

```ts
import { createApp, vaporInteropPlugin } from 'vue'
import App from './App.vue'

createApp(App).use(vaporInteropPlugin).mount('#app')
```

A wholly Vapor app can use `createVaporApp()` without interop when all its components compile to Vapor. Using the current table requires interop.

## Build and test configuration

- `vite.config.ts` configures the Vue and UnoCSS plugins; Storybook inherits it, avoiding duplicate UnoCSS plugin registration.
- `scripts/register-sfc-ts.cjs` registers the TypeScript compiler API for imported SFC prop types. TypeScript 7 ships no JS compiler API, so `.pnpmfile.cjs` supplies TypeScript 5.9.3 to Vue language tools. Keep this bridge until those tools support TypeScript 7.
- `vitest.config.ts` runs unit tests in happy-dom.
- `vitest.storybook.config.ts` runs stories through `storybookTest()` in headless Chromium. Storybook's test addon points at this config.
- `vitest.browser.config.ts` runs browser tests, including real Vapor compilation, pure Vapor state updates, and props, slots, and events across interop boundaries.

```sh
pnpm install
pnpm exec playwright install chromium  # once per machine
pnpm test:source
pnpm test
pnpm test:browser
pnpm test:story
pnpm build-storybook
pnpm storybook
```

The package is ESM, while the pnpm hook and SFC registration helper explicitly remain CommonJS. `pnpm exec vite --configLoader native` also loads the Vite config successfully on the supported Node versions.

See [Vue's RC release notes](https://github.com/vuejs/core/releases/tag/v3.6.0-rc.14) and [Storybook's migration guide](https://storybook.js.org/docs/releases/migration-guide) for upstream status.

## Storybook dependencies and bundle sizes

Storybook Docs uses React internally even when the stories use Vue. `react` and `react-dom` are explicit development dependencies so its prebundling entries resolve from the project root under pnpm. They are not library runtime dependencies.

The Storybook-only `viteFinal` configuration separates Docs, React, and the preview runtime using [Rolldown code splitting](https://rolldown.rs/reference/OutputOptions.codeSplitting). The preview entry is approximately 313 kB after minification, down from 1,128 kB. Docs is split into smaller chunks.

The upstream preview runtime (approximately 812 kB) and axe-core accessibility engine (approximately 659 kB) each ship as a single prebuilt module. The bundler cannot split those modules internally. Storybook therefore uses a documented 900 kB chunk warning budget. Vite's default 500 kB budget remains unchanged for library builds; bundle size reporting stays enabled for Storybook.
