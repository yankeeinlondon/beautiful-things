# Setup and upgrades

Verified for Storybook 10.6.7 on 2026-11-11. Use the repo's existing setup when working here; the scaffolding commands below are for new projects.

## Installation

```sh
# In an existing Vue/Vite project
pnpm create storybook@latest

# In an existing Storybook project: inspect changes from the automigrations
pnpm dlx storybook@latest upgrade
pnpm exec storybook doctor
```

Storybook 10 distributes ESM only. Its migration guide specifies Node 20.19+ or 22.12+; use a supported Node LTS satisfying **all** installed tools. This repo's engine is stricter (`^22.18.0 || >=24.0.0`). Do not copy old Node 20 CI pins into this project. Upgrade an 8.x project through 9 before 10, following each migration guide.

For manual Vue setup, these are the core and optional documentation/testing packages at the verified baseline:

```sh
pnpm add -D storybook@10.6.7 @storybook/vue3-vite@10.6.7
pnpm add -D @storybook/addon-docs@10.6.7 @storybook/addon-a11y@10.6.7
# Let the CLI configure browser tests if they are not already configured
pnpm exec storybook add @storybook/addon-vitest
```

Install Vue, Vite, TypeScript, and Vue language tools to compatible versions for the target project. Use framework peer ranges, not a stale hardcoded dependency manifest. The Vue/Vite framework re-exports renderer types; a separate direct `@storybook/vue3` dependency is unnecessary for these examples.

## Main and preview

```ts
// .storybook/main.ts
import type { StorybookConfig } from '@storybook/vue3-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|ts|tsx)'],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@storybook/addon-vitest',
  ],
  framework: {
    name: '@storybook/vue3-vite',
    options: { docgen: 'vue-component-meta' },
  },
  // Add staticDirs: ['../public'] when that directory exists (e.g. for MSW).
};
export default config;
```

```ts
// .storybook/preview.ts
import type { Preview } from '@storybook/vue3-vite';

const preview: Preview = {
  parameters: {
    layout: 'centered',
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
  },
  decorators: [() => ({ template: '<div style="padding: 2rem"><story /></div>' })],
};
export default preview;
```

Import preview CSS in `preview.ts`, never assume styles or plugins from the application's `main.ts` run in Storybook. Here the preview imports `virtual:uno.css` and the reset, and Vite owns the UnoCSS plugin. Storybook reuses the project's Vite config; use `viteFinal` with `mergeConfig` only for necessary additions and avoid registering the Vue/UnoCSS plugins twice.

Ensure the effective Vite config includes `@vitejs/plugin-vue`. A standalone configuration directory may resolve a different project root; without that plugin, raw `.vue` files reach the JavaScript parser and fail. A minimal Vue project config is:

```ts
// vite.config.ts; requires @vitejs/plugin-vue as a dev dependency
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({ plugins: [vue()] });
```

For React/Vite, use `@storybook/react-vite`, JSX decorators in `preview.tsx`, and React components. Do not paste a JSX decorator into Vue's `preview.ts`.

## Scripts and verification

```json
{
  "scripts": {
    "storybook": "storybook dev -p 6006",
    "build-storybook": "storybook build",
    "test:story": "vitest run -c vitest.storybook.config.ts"
  }
}
```

After setup changes, run the project's type check, browser story tests, and static build. Check Controls and Docs in the rendered UI when metadata or decorators change.

## Old examples to migrate

| Obsolete pattern | Storybook 10 approach |
| --- | --- |
| `@storybook/addon-essentials` and separate controls/actions/viewport addons | Essentials features are in core; keep explicit optional addons such as docs and a11y |
| `@storybook/addon-interactions` | Interaction tooling is in core; use the Vitest addon for automated story tests |
| `@storybook/test` | `storybook/test` |
| `@storybook/blocks` | `@storybook/addon-docs/blocks` |
| `@storybook/preview-api`, `@storybook/manager-api`, `@storybook/theming` | `storybook/preview-api`, `storybook/manager-api`, `storybook/theming` |
| `docs.autodocs: 'tag'` | `tags: ['autodocs']` in preview, meta, or story plus the docs addon |
| `features.storyStoreV7`, `features.buildStoriesJson` | Remove obsolete flags; modern story indexing is built in |
| CommonJS `require`/`module.exports` in main/presets | ESM imports and default export |

The test-runner is still an alternative for supported setups needing a running Storybook; it is not the default Vue/Vite path. See [testing](./interaction-testing.md).

Sources: [installation](https://storybook.js.org/docs/get-started/install), [Vite](https://storybook.js.org/docs/builders/vite), [10 migration](https://storybook.js.org/docs/releases/migration-guide), [9 migration](https://storybook.js.org/docs/releases/migration-guide-from-older-version).
