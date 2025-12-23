# Project Dependencies

## Structure

- `package.json` - Root project configuration

## Production Dependencies

- [vue](https://github.com/vuejs/core) _v3.6.0-alpha.7_

    The progressive JavaScript framework for building user interfaces. This project uses the alpha release to leverage Vapor Mode, which bypasses the Virtual DOM for improved performance.

- [unocss](https://github.com/unocss/unocss) _v66.5.10_

    Instant on-demand atomic CSS engine. Used for the styling strategy with semantic internal aliases and powers the exported preset.

- [@vueuse/core](https://github.com/vueuse/vueuse) _v14.1.0_

    Collection of essential Vue Composition Utilities for Vue 3. Provides composable functions for common tasks.

- [@vueuse/head](https://github.com/vueuse/head) _v2.0.0_

    Document head manager for Vue 3. SSR ready and used for managing meta tags, title, and other head elements.

- [inferred-types](https://github.com/inocan-group/inferred-types) _v1.4.5_

    TypeScript utility library for creating narrow, precise types with advanced type inference capabilities.

- [papaparse](https://github.com/mholt/PapaParse) _v5.5.3_

    Fast and powerful CSV parser for JavaScript. In-browser CSV parsing made easy.

- [@storybook/addon-docs](https://github.com/storybookjs/storybook) _v10.1.10_

    Storybook addon for automatic documentation generation from stories. Listed as production dependency for documentation integration.

## Development Dependencies

### Storybook

- [storybook](https://github.com/storybookjs/storybook) _v10.1.10_

    Frontend workshop for building UI components and pages in isolation. Core Storybook package.

- [@storybook/vue3-vite](https://github.com/storybookjs/storybook) _v10.1.10_

    Storybook integration for Vue 3 applications.

- [@storybook/vue3-vite](https://github.com/storybookjs/storybook) _v10.1.10_

    Storybook builder that uses Vite for Vue 3 projects, providing fast HMR during development.

- [@storybook/addon-a11y](https://github.com/storybookjs/storybook) _v10.1.10_

    Accessibility testing addon for Storybook. Tests components for WCAG compliance.

- [@storybook/addon-vitest](https://github.com/storybookjs/storybook) _v10.1.10_

    Storybook addon that integrates Vitest test runner into the Storybook UI.

### Testing

- [vitest](https://github.com/vitest-dev/vitest) _v4.0.16_

    Next generation testing framework powered by Vite. Primary test runner with first-class TypeScript support.

- [@vitest/ui](https://github.com/vitest-dev/vitest) _v4.0.16_

    Vitest UI for visualizing test results in a web interface.

- [@vitest/coverage-v8](https://github.com/vitest-dev/vitest) _v4.0.16_

    Code coverage provider for Vitest using V8 JavaScript engine's coverage capabilities.

- [@vue/test-utils](https://github.com/vuejs/test-utils) _v2.4.6_

    Official unit testing utility library for Vue.js. Provides methods to mount and interact with Vue components in tests.

- [happy-dom](https://github.com/capricorn86/happy-dom) _v20.0.11_

    JavaScript implementation of a web browser without dependencies. Used as a fast DOM environment for Vitest.

### Build Tools

- [vite](https://github.com/vitejs/vite) _v7.3.0_

    Next generation frontend tooling. Provides lightning-fast HMR and optimized production builds.

- [@vitejs/plugin-vue](https://github.com/vitejs/vite-plugin-vue) _v6.0.3_

    Official Vite plugin for Vue 3 single-file component support.

- [unocss](https://github.com/unocss/unocss) _v66.5.10_

    Also used as dev dependency for development-time CSS generation.

- [@unocss/reset](https://github.com/unocss/unocss) _v66.5.10_

    CSS reset styles provided by UnoCSS. Normalizes default browser styles.

### TypeScript

- [typescript](https://github.com/microsoft/TypeScript) _v5.9.3_

    TypeScript is a language for application-scale JavaScript with static type checking.

- [vue-tsc](https://github.com/vuejs/language-tools) _v3.2.1_

    TypeScript command-line compiler wrapper for Vue. Type-checks Vue SFC files.

- [@types/node](https://github.com/DefinitelyTyped/DefinitelyTyped) _v25.0.3_

    TypeScript definitions for Node.js APIs.

- [@types/papaparse](https://github.com/DefinitelyTyped/DefinitelyTyped) _v5.5.2_

    TypeScript definitions for PapaParse CSV parser.

### Development Utilities

- [bumpp](https://github.com/antfu/bumpp) _v10.3.2_

    Interactive CLI tool to bump version numbers in package.json and other files, with automatic changelog generation.

- [husky](https://github.com/typicode/husky) _v9.1.7_

    Git hooks made easy. Automates tasks like linting and testing on git commits and pushes.

- [jiti](https://github.com/unjs/jiti) _v2.6.1_

    Runtime TypeScript and ESM support for Node.js with hot module reloading capabilities.

- [npm-run-all](https://github.com/mysticatea/npm-run-all) _v4.1.5_

    CLI tool to run multiple npm scripts in parallel or sequential mode with simple syntax.
