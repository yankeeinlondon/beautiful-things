# Project Dependencies

Updated 2026-11-12. Versions below are the declared version ranges in `package.json`, including `^` where upgrades are allowed; they are not necessarily the exact installed versions in `pnpm-lock.yaml`. Use `pnpm outdated` to check for available updates. Vue is pinned to 3.6.0-rc.14 for Vapor support.

## Toolchain requirements

- Node.js 22.18+ on the 22.x line, or 24+.
- pnpm 10.26.2, pinned in `packageManager`.
- ESM configuration via `package.json`'s `type: module`; helper scripts that use CommonJS retain `.cjs` extensions.
- TypeScript 7 for direct `tsc` usage; Vue type checking uses `vue-tsc` with the TypeScript 5.9 compiler API supplied by `.pnpmfile.cjs`.
- Storybook and its official addons use `^10.6.7`; Vitest packages use `^5.1.0`. Manager APIs come from `storybook/manager-api`.

## Structure

- `package.json` - Root project configuration

## Peer Dependencies

- [vue](https://github.com/vuejs/core) `3.6.0-rc.14`

    Required peer dependency and development dependency. The progressive JavaScript framework for building user interfaces. This project uses the 3.6 release candidate to leverage Vapor Mode, which bypasses the Virtual DOM for improved performance.

- [unocss](https://github.com/unocss/unocss) `^66.12.0`

    Optional peer dependency and development dependency. Instant on-demand atomic CSS engine. Used for the styling strategy with semantic internal aliases and powers the exported preset.

## Production Dependencies

- [@vueuse/core](https://github.com/vueuse/vueuse) `^15.0.0`

    Collection of essential Vue Composition Utilities for Vue 3. Provides composable functions for common tasks.

- [@vueuse/head](https://github.com/vueuse/head) `^2.0.0`

    Document head manager for Vue 3. SSR ready and used for managing meta tags, title, and other head elements.

- [inferred-types](https://github.com/inocan-group/inferred-types) `^1.5.11`

    TypeScript utility library for creating narrow, precise types with advanced type inference capabilities.

- [papaparse](https://github.com/mholt/PapaParse) `^5.7.1`

    Fast and powerful CSV parser for JavaScript. In-browser CSV parsing made easy.

## Development Dependencies

### Storybook

- [@chromatic-com/storybook](https://github.com/chromaui/addon-visual-tests) `^5.6.0`

    Chromatic visual testing integration for Storybook.

- [@storybook/addon-themes](https://github.com/storybookjs/storybook) `^10.6.7`

    Theme switching in Storybook previews.

- [react](https://github.com/facebook/react) and [react-dom](https://github.com/facebook/react) `19.3.1`

    Explicit development dependencies for Storybook Docs and its Vite prebundling entries. Vue remains the component library runtime.

- [@storybook/addon-docs](https://github.com/storybookjs/storybook) `^10.6.7`

    Storybook addon for automatic documentation generation from stories. Kept in development dependencies alongside the other Storybook addons.

- [storybook](https://github.com/storybookjs/storybook) `^10.6.7`

    Frontend workshop for building UI components and pages in isolation. Core Storybook package.

- [@storybook/vue3-vite](https://github.com/storybookjs/storybook) `^10.6.7`

    Storybook integration for Vue 3 applications.

- [@storybook/addon-a11y](https://github.com/storybookjs/storybook) `^10.6.7`

    Accessibility testing addon for Storybook. Tests components for WCAG compliance.

- [@storybook/addon-vitest](https://github.com/storybookjs/storybook) `^10.6.7`

    Storybook addon that integrates Vitest test runner into the Storybook UI.

### Testing

- [@vitest/browser-playwright](https://github.com/vitest-dev/vitest) `^5.1.0`

    Playwright browser provider for Vitest browser tests.

- [vitest-browser-vue](https://github.com/vitest-dev/vitest-browser-vue) `^3.1.0`

    Vue component rendering utilities for Vitest browser tests.

- [vitest](https://github.com/vitest-dev/vitest) `^5.1.0`

    Next generation testing framework powered by Vite. Primary test runner with first-class TypeScript support.

- [@vitest/ui](https://github.com/vitest-dev/vitest) `^5.1.0`

    Vitest UI for visualizing test results in a web interface.

- [@vitest/coverage-v8](https://github.com/vitest-dev/vitest) `^5.1.0`

    Code coverage provider for Vitest using V8 JavaScript engine's coverage capabilities.

- [@vue/test-utils](https://github.com/vuejs/test-utils) `^2.5.1`

    Official unit testing utility library for Vue.js. Provides methods to mount and interact with Vue components in tests.

- [happy-dom](https://github.com/capricorn86/happy-dom) `^21.0.4`

    JavaScript implementation of a web browser without dependencies. Used as a fast DOM environment for Vitest.

### Build Tools

- [vue](https://github.com/vuejs/core) `3.6.0-rc.14`

    Local Vue runtime and compiler for development and builds; also declared as a required peer dependency.

- [vite](https://github.com/vitejs/vite) `^8.3.8`

    Next generation frontend tooling. Provides lightning-fast HMR and optimized production builds.

- [@vitejs/plugin-vue](https://github.com/vitejs/vite-plugin-vue) `^6.0.10`

    Official Vite plugin for Vue 3 single-file component support.

- [unocss](https://github.com/unocss/unocss) `^66.12.0`

    Also used as dev dependency for development-time CSS generation.

- [@unocss/reset](https://github.com/unocss/unocss) `^66.12.0`

    CSS reset styles provided by UnoCSS. Normalizes default browser styles.

### TypeScript

- [vue-component-meta](https://github.com/vuejs/language-tools) `^3.3.14`

    Extracts Vue component metadata for Storybook documentation. Uses the TypeScript 5.9.3 compiler API supplied by `.pnpmfile.cjs`.

- [typescript](https://github.com/microsoft/TypeScript) `^7.0.2`

    TypeScript is a language for application-scale JavaScript with static type checking. This project uses the native (Go-based) TypeScript 7 release; its npm package ships only the `tsc` CLI, so tooling that needs the classic JS compiler API (`vue-component-meta`, `@vue/language-core`, `vue-tsc`, and the SFC compiler's imported-type resolution) is pinned to the TypeScript 5.9.3 line via `.pnpmfile.cjs`.

- [vue-tsc](https://github.com/vuejs/language-tools) `^3.3.14`

    TypeScript command-line compiler wrapper for Vue. Type-checks Vue SFC files.

- [@types/node](https://github.com/DefinitelyTyped/DefinitelyTyped) `^26.6.6`

    TypeScript definitions for Node.js APIs.

- [@types/papaparse](https://github.com/DefinitelyTyped/DefinitelyTyped) `^5.5.2`

    TypeScript definitions for PapaParse CSV parser.

### Development Utilities

- [bumpp](https://github.com/antfu/bumpp) `^12.3.0`

    Interactive CLI tool to bump version numbers in package.json and other files, with automatic changelog generation.

- [husky](https://github.com/typicode/husky) `^9.1.7`

    Git hooks made easy. Automates tasks like linting and testing on git commits and pushes.

- [jiti](https://github.com/unjs/jiti) `^2.7.0`

    Runtime TypeScript and ESM support for Node.js with hot module reloading capabilities.

- [npm-run-all](https://github.com/mysticatea/npm-run-all) `^4.1.5`

    CLI tool to run multiple npm scripts in parallel or sequential mode with simple syntax.
