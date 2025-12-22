I want to build a Table component for VueJS. It has the following requirements:

## Global

- it MUST follow the design system defined in:  [Design Strategy](../../../docs/design-strategy.md)
- always use Typescript and try to provide as much typing assistance as possible

## Interface

- `data`
    - The data for the table is passed in to the `data` property
    - but the user can alternatively pass the data into the **default slot**

- `title`
    - The component accepts a `title` property
    - but the user can alternatively pass the **title** into the "title" named slot.

- `footer`
    - The component accepts a `footer` property
    - but the user can alternatively provide this as the "footer" named slot.

### Pagination

- `max-rows`
    - numeric constraint which 

## Chart Data

The data for the table can be of the following formats:

- Comma Separated Values (**CSV**)
- Tab Separated Values (**TSV**)
- JSON Object array (**JSON<Object[]>**)
- JS/TS Object array (**Object[]**)

**Note:** The data is assumed to NOT have a row for column names (because we define columns separately)


## Context

### What is Vapor Mode?

Inspired by frameworks like Solid.js, Vapor Mode compiles Vue Single-File Components (SFCs) into JavaScript code that performs direct, efficient DOM manipulations, bypassing the overhead associated with VDOM diffing.

**Key characteristics:**

- **No Virtual DOM**: It removes the VDOM runtime entirely for vapor components, resulting in smaller bundle sizes and faster rendering.
- **Performance:** Benchmarks show that apps using Vapor Mode can achieve performance comparable to or better than Solid and Svelte.
- **Opt-in & Gradual Adoption:** It's an opt-in feature, not a breaking change. Developers will be able to enable it on a per-component basis or for an entire application.
- Syntax Compatibility: Developers can write the same standard Vue code (using the Composition API with <script setup>) and the compiler will handle the optimized output.
- **Interoperability:** Vapor components are designed to be embeddable within existing VDOM applications, allowing for gradual migration and optimization of performance-critical parts of an app. 
- **Status and Usage**

Vapor Mode is a feature of the upcoming Vue 3.6 release, which is expected to be stable later in 2025. 
To experiment with the feature in an alpha/beta release, you can typically opt-in by adding the vapor attribute to your script tag: 

```vue
<script setup vapor>
// Your standard Composition API code
</script>

<template>
  <!-- Your standard template -->
</template>
```

You can explore the feature in the Vapor Playground or check the official progress on the [vuejs/vue-vapor GitHub repository](https://ubugeeei.github.io/reading-vuejs-core-vapor/).

### Using Vapor mode in late 2025

There are ways to try Vapor mode in Vue 3.5 but there are already alpha releases of Vue 3.6 which includes Vapor mode out of the box. Since we're so close now, the best way to develop for Vapor mode is using the latest alpha/beta.
