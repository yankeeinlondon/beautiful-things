---
kind: repo-locked
name: beautiful-things
description: important standards and techniques used when developing components in the 'beautiful-things' repo; always use this when working on source code or tests.
---

# Beautiful Things

## Standards

1. **VueJS**

    This repo provides VueJS components and we render them in two distinct ways:

    - **Vapor Mode** - the newest form of rendering found in 3.6 (including betas) onward; it does NOT use the virtual DOM (use the `vue` Agent Skill for more on this)
    - **DOM Rendering** - the traditional form of rendering that uses the virtual DOM

    > **Note:** read the document [Vapor Mode Optionality](docs/vapor-mode-optionality.md) for more details on how a single component can be transpiled into both forms

    This library uses the modern **Composition API** and will never use nor was it meant to support callers using the **Options API**:

    - we also use the `<script setup lang='ts'>` convention for our script blocks in 99% of cases; 
    - if the older `<script>` tag is used you must be clear on WHY this is being used and include a comment in the file describing the reason

2. **Typescript**

    - All components will use Typescript (not Javascript)!
    - All devops scripts will also use Typescript (never use JS or Python or bash)! These devops skills should assume that `bun` is available as a runner.
    - Strong typing is important; absolutely no use of `any` anywhere! Use `unknown` where it's appropriate but always try to provide well thought out types. 
        - narrow types are typically preferred over wider types but there may be cases where wide are the right choice
        - if you are opting for a wider type then you should add a comment in the code saying why you chose that
    - All exported symbols should include `/** {documentation} */` based comments to help callers understand the symbol
    
3. **Directory Structure**

    All **components** will reside under `src/components/{container-component-name}/*` as SFC and TS files. Where a "container component" is:

    - a component that is the outer wrapper UI element IS considered a "container component"
    - those components which are wrapped by a container component are NOT considered a "container component"

    So, for example, if we were building a `TabGroup` component for callers of this library to use we may well have child components like `Tab`, `TabPanels`, `TabPanel`, etc. and while these components _can_ be imported by a caller a caller is typically just interested in the the "container components" which are the functional focus as well as the testing focus because they _compose_ all the child components on an as needed basis.

    ```txt
    src/
    └── components/
        └── TabGroup/
            ├── TabGroup.vue
            ├── Tab.vue
            ├── TabPanel.vue
            └── TabPanels.vue
    ```

    - All **documentation** for the project will reside under the `docs/` directory.
    - All **specifications** will reside under `features/{YYYY-MM-DD-name}/spec.md` or `fixes/{YYYY-MM-DD-name}/spec.md` (depending on whether the spec if a feature or a fix)
        > Important: 
        > 
        > - specifications are **change** documents and they contain important information about how the current state should _change_. 
        > - specifications should never be confused with real documentation that resides in `docs/`
        > - specifications which have been completed will be moved to a `_completed` directory and eventually removed from the repo
        > - be sure that all specifications have clear instructions on how to move the changes they are describing into proper documentation under `docs/`

4. **Testing**

    - We will use [Vitest](https://vitest.dev/) as our primary test runner.
    - We strive for 100% test coverage
    - We have both **runtime** and **type** tests
    - All component's parameters must always be typed and those types tested
