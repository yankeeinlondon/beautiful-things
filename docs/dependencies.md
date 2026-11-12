# Project Dependencies

Updated 2026-11-11. Package versions below follow `package.json`; use `pnpm outdated` to check for new stable releases. Vue is deliberately pinned to the latest 3.6 RC because Vapor is not available in the stable 3.5 line.

## Toolchain requirements

- Node.js 22.18+ on the 22.x line, or 24+.
- pnpm 10.26.2, pinned in `packageManager`.
- ESM configuration via `package.json`'s `type: module`; helper scripts that use CommonJS retain `.cjs` extensions.
- TypeScript 7 for direct `tsc` usage; Vue type checking uses `vue-tsc` with the TypeScript 5.9 compiler API supplied by `.pnpmfile.cjs`.
- Storybook 10.6.7 supports Vitest 5 without peer overrides. The unused Storybook 8 `@storybook/manager-api` dependency has been removed; current manager APIs come from `storybook/manager-api`.

## Structure

- `package.json` - Root project configuration

## Production Dependencies

- [vue](https://github.com/vuejs/core) _v3.6.0-rc.14_

    The progressive JavaScript framework for building user interfaces. This project uses the 3.6 release candidate to leverage Vapor Mode, which bypasses the Virtual DOM for improved performance.

- [unocss](https://github.com/unocss/unocss) _v66.12.0_

    Instant on-demand atomic CSS engine. Used for the styling strategy with semantic internal aliases and powers the exported preset.

- [@vueuse/core](https://github.com/vueuse/vueuse) _v15.0.0_

    Collection of essential Vue Composition Utilities for Vue 3. Provides composable functions for common tasks.

- [@vueuse/head](https://github.com/vueuse/head) _v2.0.0_

    Document head manager for Vue 3. SSR ready and used for managing meta tags, title, and other head elements.

- [inferred-types](https://github.com/inocan-group/inferred-types) _v1.5.11_

    TypeScript utility library for creating narrow, precise types with advanced type inference capabilities.

- [papaparse](https://github.com/mholt/PapaParse) _v5.7.1_

    Fast and powerful CSV parser for JavaScript. In-browser CSV parsing made easy.

## Development Dependencies

### Storybook

- [react](https://github.com/facebook/react) and [react-dom](https://github.com/facebook/react) _v19.3.1_

    Explicit development dependencies for Storybook Docs and its Vite prebundling entries. Vue remains the component library runtime.

- [@storybook/addon-docs](https://github.com/storybookjs/storybook) _v10.6.7_

    Storybook addon for automatic documentation generation from stories. Kept in development dependencies alongside the other Storybook addons.

- [storybook](https://github.com/storybookjs/storybook) _v10.6.7_

    Frontend workshop for building UI components and pages in isolation. Core Storybook package.

- [@storybook/vue3-vite](https://github.com/storybookjs/storybook) _v10.6.7_

    Storybook integration for Vue 3 applications.

- [@storybook/addon-a11y](https://github.com/storybookjs/storybook) _v10.6.7_

    Accessibility testing addon for Storybook. Tests components for WCAG compliance.

- [@storybook/addon-vitest](https://github.com/storybookjs/storybook) _v10.6.7_

    Storybook addon that integrates Vitest test runner into the Storybook UI.

### Testing

- [vitest](https://github.com/vitest-dev/vitest) _v5.1.0_

    Next generation testing framework powered by Vite. Primary test runner with first-class TypeScript support.

- [@vitest/ui](https://github.com/vitest-dev/vitest) _v5.1.0_

    Vitest UI for visualizing test results in a web interface.

- [@vitest/coverage-v8](https://github.com/vitest-dev/vitest) _v5.1.0_

    Code coverage provider for Vitest using V8 JavaScript engine's coverage capabilities.

- [@vue/test-utils](https://github.com/vuejs/test-utils) _v2.5.1_

    Official unit testing utility library for Vue.js. Provides methods to mount and interact with Vue components in tests.

- [happy-dom](https://github.com/capricorn86/happy-dom) _v21.0.4_

    JavaScript implementation of a web browser without dependencies. Used as a fast DOM environment for Vitest.

### Build Tools

- [vite](https://github.com/vitejs/vite) _v8.3.8_

    Next generation frontend tooling. Provides lightning-fast HMR and optimized production builds.

- [@vitejs/plugin-vue](https://github.com/vitejs/vite-plugin-vue) _v6.0.10_

    Official Vite plugin for Vue 3 single-file component support.

- [unocss](https://github.com/unocss/unocss) _v66.12.0_

    Also used as dev dependency for development-time CSS generation.

- [@unocss/reset](https://github.com/unocss/unocss) _v66.12.0_

    CSS reset styles provided by UnoCSS. Normalizes default browser styles.

### TypeScript

- [typescript](https://github.com/microsoft/TypeScript) _v7.0.2_

    TypeScript is a language for application-scale JavaScript with static type checking. This project uses the native (Go-based) TypeScript 7 release; its npm package ships only the `tsc` CLI, so tooling that needs the classic JS compiler API (`vue-component-meta`, `@vue/language-core`, `vue-tsc`, and the SFC compiler's imported-type resolution) is pinned to the TypeScript 5.9.3 line via `.pnpmfile.cjs`.

- [vue-tsc](https://github.com/vuejs/language-tools) _v3.3.14_

    TypeScript command-line compiler wrapper for Vue. Type-checks Vue SFC files.

- [@types/node](https://github.com/DefinitelyTyped/DefinitelyTyped) _v26.6.6_

    TypeScript definitions for Node.js APIs.

- [@types/papaparse](https://github.com/DefinitelyTyped/DefinitelyTyped) _v5.5.2_

    TypeScript definitions for PapaParse CSV parser.

### Development Utilities

- [bumpp](https://github.com/antfu/bumpp) _v12.3.0_

    Interactive CLI tool to bump version numbers in package.json and other files, with automatic changelog generation.

- [husky](https://github.com/typicode/husky) _v9.1.7_

    Git hooks made easy. Automates tasks like linting and testing on git commits and pushes.

- [jiti](https://github.com/unjs/jiti) _v2.7.0_

    Runtime TypeScript and ESM support for Node.js with hot module reloading capabilities.

- [npm-run-all](https://github.com/mysticatea/npm-run-all) _v4.1.5_

    CLI tool to run multiple npm scripts in parallel or sequential mode with simple syntax.
