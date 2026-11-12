---
prompt: |-
    Building a modern VueJS application includes at least considering the inclusion of a popular VueJS component library (with the alternative being creating one yourself). Your task is to research what the best VueJS UI libraries in ({{ctx.month_name}}, {{ctx.year}}). Your evaluation should consider:

    - support for latest VueJS versions
    - a comprehensive description of both what components the libraries have as well as how each library handles "reuse" of:
        - color variants
        - animation (if any)
        - other style variants
    - whether or not the given library has support for "Vapor mode" (or plans to add it soon)
    - what license(s) the component library is offered under
    - what the developer community says about this library framework
    - when does this component library make sense? when does it not?
    - what -- if any -- architectural assumptions or constraints does the UI library impose?
    - what -- if any -- stylistic assumptions or constraints does the UI library impose?
    - does this component library provide "unstyled" components or are styles always baked in?
    - does this style come with various "themes" to choose from? Which ones? How do they differ? Is there an a simple way for users/callers of this component library to create their own?
    - You should give examples where possible (note: examples should always using Typescript code not Javascript and always use the modern Composition style not the old Options API). 
    - your research should be written up as well-formed CommonMark Markdown and if you want to provide data visualizations you are free to use mermaidjs blocks

    Once you've completed the research and written up the _per library_ information you should provide a well thought out summary of your findings across the libraries. In this summary you should also consider and report on both "styled" and "unstyled" components separately.

    Finally, once the prose document is complete you should set the `libraries` Frontmatter property to be a list of all of the UI libraries you used in your research. Each item in the list should be a Markdown link: `[{Library Name}](URL)`

    > Note:
    > 
    > You MUST do your own research into the top libraries available but that list should include:
    > 
    > - [Reka](https://reka-ui.com)
    > - [Shadcn Vue](https://github.com/unovue/shadcn-vue)
    > - [Inspira UI](https://inspira-ui.com/)
    > 
    > If you haven't found at least 5 (ideall more) libraries beyond the ones above you have NOT done enough research!
libraries:
  - "[Reka UI](https://reka-ui.com)"
  - "[shadcn-vue](https://github.com/unovue/shadcn-vue)"
  - "[Inspira UI](https://inspira-ui.com/)"
  - "[PrimeVue](https://primevue.dev/)"
  - "[Nuxt UI](https://ui.nuxt.com/)"
  - "[Vuetify](https://vuetifyjs.com/)"
  - "[Quasar](https://quasar.dev/)"
  - "[Element Plus](https://element-plus.org/)"
  - "[Naive UI](https://www.naiveui.com/)"
  - "[Headless UI for Vue](https://headlessui.com/v1/vue/menu)"
  - "[Oruga](https://oruga-ui.com/)"
  - "[Vant](https://vant-ui.github.io/vant/)"
hash: 2ef207d3a4b1c501-4e168eef8ea6f03f
last_updated: 2026-11-12
---

# Vue UI libraries for November 2026

Research checked on **12 November 2026**. This comparison covers twelve libraries: the three requested projects and nine additional candidates. “Best” means the best fit for a particular application, design ownership model, and rendering requirement; there is no useful universal winner.

For a new application, my initial shortlist is **Nuxt UI for a coordinated Tailwind-based product**, **PrimeVue for broad business widgets when its current license fits**, **Vuetify for Material Design**, and **Quasar when cross-platform delivery matters**. For a design system whose appearance you own, start with **Reka UI**, **shadcn-vue**, or **Oruga**, according to how much structure and styling you want supplied. **Inspira UI is an expressive visual supplement**, rather than a replacement for an application's core forms and data components. The detailed evaluations and final recommendations explain these judgments.

## Evidence, versions, and Vapor terminology

The latest stable Vue release found was **3.5.45**; **3.6.0-rc.15**, published on 12 November, was still a prerelease. This repository currently pins **3.6.0-rc.14**. A library supporting Vue 3 or satisfying a stable-version peer range does not thereby promise compatibility with every 3.6 RC. Ordinary semver ranges such as `^3.0.0` also generally exclude prereleases. Vuetify's current manifest explicitly includes `^3.6.0-0`, a stronger declaration of RC acceptance, but still not native Vapor support. Sources: [Vue releases](https://github.com/vuejs/core/releases), [Vuetify package manifest](https://github.com/vuetifyjs/vuetify/blob/master/packages/vuetify/package.json).

Three different claims must be kept separate:

1. **Vue 3 support:** the library works with Vue's normal virtual DOM renderer.
2. **Vapor interop:** a Vapor-authored region hosts a VDOM dependency through Vue's interop layer. Both runtimes may be shipped, and slot/ref boundaries can still expose bugs.
3. **Native Vapor:** the library itself supplies components compiled for Vapor and can participate in an app that excludes the VDOM runtime. Adding `vapor` to a consumer's SFC does not recompile an installed dependency.

Vue's [3.6 RC overview](https://github.com/vuejs/core/releases/tag/v3.6.0-rc.1) documents the opt-in rendering model and interop. VNode inspection, instance-dependent helpers, render functions, and directives are especially relevant when assessing dependencies. **None of the twelve evaluated distributions is established by this research as a complete, production-ready native Vapor suite.** There is meaningful interop progress, described per library below; it should not be relabeled as a native build.

This is documentation, release, source, and community research, **not an executed twelve-library compatibility or performance benchmark**. Examples are illustrative and use TypeScript and Composition API. They assume the stated installation, CSS, and providers; they are not claims of successful RC.15 execution. SFC examples intentionally use ordinary `<script setup lang="ts">` at third-party VDOM boundaries. In this Vapor-first repository, keep such examples in a documented VDOM subtree unless an integration is separately verified.

Community evidence comes from actual user reports and contributor discussions. It is anecdotal and self-selected. A bug report establishes that someone encountered a problem, not that all users encounter it; project announcements establish maintainer intent, not independent satisfaction. Library download counts would also double-count dependencies such as Reka inside Nuxt UI, so they are not used as a ranking.

## 1. Reka UI

### Components and ownership

**Reka UI 2.11.0** is the stable line checked; **3.0.0-alpha.0** is a separate preview. Reka is the successor to Radix Vue and provides unstyled, accessible building blocks. Its useful coverage includes dialogs and alert dialogs, popovers and hover cards, tooltips, menus, navigation menus, accordions, tabs, checkbox/radio/switch controls, sliders, select/listbox/combobox interactions, number and date fields, calendars and range calendars, tags, tree views, pagination, splitters, scrolling, and toast primitives. It concentrates on interaction and composition; it is not a ready-made dashboard, spreadsheet, charting suite, or server-side data layer. Sources: [introduction](https://reka-ui.com/docs/overview/introduction), [stable release](https://github.com/unovue/reka-ui/releases/tag/v2.11.0).

Component maturity also varies within the stable package: the v2 catalogue marks the date families, Tree, Drawer, and several newer controls **Alpha**. A stable npm package does not mean every exported component has a stable API. See the [current component navigation](https://reka-ui.com/docs/components/switch).

### Reusable appearance, themes, and motion

There are **no supplied visual themes, color palettes, or standard `primary`/`danger` appearance variants**. You create those once in your own wrapper components and CSS tokens, using plain CSS, UnoCSS, Tailwind, or another system. Parts accept classes, and state attributes such as `data-state` let a shared stylesheet cover open, selected, and disabled states. Even functional styling, such as making a dialog overlay cover the viewport, is your responsibility. This is genuine unstyled behavior, not merely a neutral-looking theme. See [styling](https://reka-ui.com/docs/guides/styling).

Animation is opt-in: reuse CSS keyframes across parts, use Vue transitions, or integrate a motion library. Presence handling can delay removal for exit animations; `forceMount` supports externally managed presence. No animation aesthetic is imposed. See [animation and transitions](https://reka-ui.com/docs/guides/animation). V3 changes some state attribute vocabulary and adds exit-transition facilities, so a v2 stylesheet should not be assumed compatible without review.

### Architecture, Vue, and Vapor

Compound parts share context through their roots; controlled `v-model` and uncontrolled defaults coexist. Portals, focus management, positioning, and `asChild` composition are important parts of the contract. The stable package declares Vue `>=3.4.0`. The v3 alpha reorganizes logic into composables and changes ref, state, and event contracts; that is a migration, not a reason to silently select `@alpha`. Sources: [package manifest](https://github.com/unovue/reka-ui/blob/v2/packages/core/package.json), [v3 roadmap](https://github.com/unovue/reka-ui/issues/2721).

**Vapor:** the maintainer's September roadmap comment explicitly says v3 remains VDOM-based, with a native Vapor build outside 3.0's scope. Interop is expected but was not certified there. A November shadcn-vue report finds direct Reka usage can work while `as-child` across a Vapor slot boundary fails. Thus even v3's new composables do not establish native compatibility. Sources: [maintainer discussion](https://github.com/unovue/reka-ui/issues/2721#issuecomment-5542285980), [concrete interop report](https://github.com/unovue/shadcn-vue/issues/2006).

### License, community, and fit

The core is **MIT**, as declared in its [manifest](https://github.com/unovue/reka-ui/blob/v2/packages/core/package.json). Users praise its breadth and the difficult keyboard/accessibility behavior it handles, while noting its role underneath other Vue libraries; see the [Reka adoption discussion](https://www.reddit.com/r/vuejs/comments/1od86id/rekaui_why/). A separate [Vue 3.6 bundle report](https://github.com/unovue/reka-ui/issues/3018) highlights a namespace-import tree-shaking issue in 2.11.0. That report is a reason to inspect your production bundle, not a measured size comparison in this review.

**Choose it** for a distinctive brand, an in-house design system, or this repository's CSS-framework-independent styling goals when a VDOM boundary is acceptable. **Avoid it as the only toolkit** when the team needs finished enterprise tables or has no budget to design, assemble, and verify components. Accessibility primitives reduce work, but your labels, composition, contrast, and focus styling still determine the final result.

This small wrapper makes state and presentation ownership explicit, without crossing an `as-child` boundary:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SwitchRoot, SwitchThumb } from 'reka-ui'

const enabled = ref(false)
</script>

<template>
  <SwitchRoot v-model="enabled" class="brand-switch" aria-label="Email updates">
    <SwitchThumb class="brand-switch-thumb" />
  </SwitchRoot>
</template>

<style scoped>
.brand-switch {
  --brand-accent: #6750a4;
  width: 2.75rem;
  padding: 0.2rem;
  border: 0;
  border-radius: 2rem;
  background: #727272;
}
.brand-switch[data-state='checked'] { background: var(--brand-accent); }
.brand-switch:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 3px; }
.brand-switch-thumb {
  display: block;
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  background: white;
  transition: transform 160ms ease;
}
.brand-switch-thumb[data-state='checked'] { transform: translateX(1.3rem); }
@media (prefers-reduced-motion: reduce) {
  .brand-switch-thumb { transition: none; }
}
</style>
```

## 2. shadcn-vue

### Components and ownership

**CLI 2.9.0** was the release checked. shadcn-vue distributes editable component source into your application. It includes buttons, cards, fields and form patterns, dialogs/sheets/drawers, menus, tooltips, selects, date pickers, calendars, command interfaces, tables, charts, navigation, sidebars, loading/empty states, and larger blocks. The 2026 catalogue also includes chat components and AI interface patterns. Components draw on Reka and specialist dependencies; the data-table guide assembles TanStack Table rather than supplying an independent enterprise grid. Sources: [introduction and catalogue](https://www.shadcn-vue.com/docs/introduction), [release](https://github.com/unovue/shadcn-vue/releases/tag/v2.9.0), [current changelog](https://www.shadcn-vue.com/docs/changelog).

### Reusable appearance, themes, and motion

These are **styled components built on unstyled primitives**. Color roles are shared CSS variables with foreground pairs; light/dark selectors change tokens centrally. Variant recipes, commonly using Class Variance Authority, make options such as default, destructive, outline, secondary, ghost, link, and size reusable. You can edit the recipe once instead of overriding every button. Removing these styles is possible because you own the files, but that is not a supported suite-wide unstyled switch. See [button variants](https://www.shadcn-vue.com/docs/components/button) and [theming](https://www.shadcn-vue.com/docs/theming).

Do not reduce its current theme choices to the old Default/New York pair. The [current style registry](https://github.com/unovue/shadcn-vue/blob/dev/apps/v4/registry/styles.ts) lists **Vega** (classic neutral proportions), **Nova** (less spacing), **Maia** (rounder and roomier), **Lyra** (angular, suited to monospaced typography), **Mira** (dense controls), **Luma** (translucent/luminous surfaces), **Sera** (editorial typography), and **Rhea** (updated shadcn proportions and interaction details). Neutral, Gray, Zinc, Stone, and Slate are base palettes, distinct from these structural styles. The [Create tool](https://www.shadcn-vue.com/create) generates presets for colors, fonts, radius, icons, and style. Older CLI documentation still discusses New York and a deprecated Default style; match instructions to your actual registry generation.

Motion reuses state-driven animation utilities and CSS transitions, rather than imposing a scene-animation runtime on every component. You own the resulting classes and can centralize duration/easing and reduced-motion behavior. The current class merger is the `cn` package; older copied components may still have a local `clsx`/`tailwind-merge` helper. These details and the move of Drawer to Reka are documented in the [changelog](https://www.shadcn-vue.com/docs/changelog).

### Architecture, Vue, Vapor, and license

The architecture assumes source ownership, a compatible Tailwind setup, registry configuration/aliases, and component-specific dependencies. It works with Vue 3 and Nuxt; the CLI version is not a Vue runtime compatibility promise. Upgrading dependencies does not automatically reconcile your edited component files with newer registry files. The code is **MIT**: [license](https://github.com/unovue/shadcn-vue/blob/dev/LICENSE).

**Vapor:** [issue #2006](https://github.com/unovue/shadcn-vue/issues/2006), tested by its reporter on Vue 3.6.0-rc.13, identifies instance-dependent forwarding helpers and nonfunctional `as-child` triggers. Some simple controls work; that does not establish suite-wide support. Keep generated wrappers and compound interactions in a VDOM subtree, and test the entire trigger/content composition. No dated native release commitment was found.

### Community and fit

Users value direct control over component source and theme customization; others describe assembly and customization as tedious. Both views appear in the [TypeScript/customization discussion](https://www.reddit.com/r/vuejs/comments/1obu6yk/looking_for_a_customizable_typescriptfriendly_vue/). **Choose it** when a product team wants a polished starting point but expects to change component internals. **Avoid it** when automatic centralized upgrades, minimal local UI code, pure Vapor, or freedom from Tailwind are requirements.

After generating the Button into your configured local UI directory, variants stay consistent across callers:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Button } from '@/components/ui/button'

const acknowledged = ref(false)
</script>

<template>
  <Button variant="outline" size="sm" @click="acknowledged = !acknowledged">
    {{ acknowledged ? 'Acknowledged' : 'Acknowledge' }}
  </Button>
</template>
```

## 3. Inspira UI

### Components and ownership

Inspira's current [browser catalogue](https://inspira-ui.com/docs/en/components) showed **155 components**. Its strengths are animated text, backgrounds, cards, cursors, buttons, testimonials, device mockups, visualizations, and effects involving canvas or 3D. Examples include shimmer effects, marquees, aurora backgrounds, interactive cards, and text reveal treatments. Forms exist, but this is not a comprehensive business application suite with the table, validation, navigation, and localization depth of a general-purpose toolkit.

Components are copied or installed from a registry into your source tree. This gives granular control and also makes you responsible for fixes in your local copies. It complements shadcn-vue and Nuxt UI particularly well. Sources: [project README](https://github.com/unovue/inspira-ui/blob/main/README.md), [installation](https://inspira-ui.com/docs/en/getting-started/installation).

### Reusable appearance, themes, and motion

The current installation targets **Tailwind CSS 4**; the v1 site serves Tailwind 3 projects. Shared semantic CSS variables support light/dark styling and include mappings to Nuxt UI tokens. Individual effects also expose colors, dimensions, speeds, and animation parameters, sometimes through local CSS rather than a uniform cross-library variant API. Thus a shared primary color does not automatically retheme every hardcoded gradient or canvas shader. There is no documented suite of named visual themes comparable to PrimeVue's four presets. Create your own theme by editing shared tokens and wrapping selected effects. See [installation and token mappings](https://inspira-ui.com/docs/en/getting-started/installation).

Animation is central to the library. Depending on the component, it uses CSS keyframes, `motion-v`, VueUse, or additional rendering dependencies. Reuse is often at the individual effect or wrapper level, not a single global animation preset. For example, [ShimmerButton's source](https://github.com/unovue/inspira-ui/blob/main/app/components/inspira/ui/shimmer-button/ShimmerButton.vue) maps `shimmerColor`, `shimmerDuration`, `background`, and `borderRadius` into CSS variables. Inventory heavy scene dependencies and provide suitable reduced-motion alternatives for the effects you adopt.

### Vue, Vapor, architecture, and license

The documented target is modern Vue 3/Nuxt. Browser-based scenes bring DOM/canvas/WebGL requirements, lifecycle cleanup, and sometimes client-only boundaries in SSR applications. Do not infer that every animation renderer has the same SSR behavior as a simple CSS button. The visual styling is supplied in the copied source; there is **no blanket unstyled mode**.

**Vapor:** no documented suite-wide native build or dated near-term commitment was found in the reviewed installation, source, and issue search. Simple copied SFCs may be convertible, but `motion-v`, VueUse composables, and scene wrappers need individual audits. Source ownership makes conversion possible; it does not establish compatibility in advance.

The public component repository is **MIT**: [license](https://github.com/unovue/inspira-ui/blob/main/LICENSE). **Inspira UI Pro is a separate paid template offering**, so the public license should not be assumed to cover a purchased template or its media assets; see [Pro catalogue](https://pro.inspira-ui.com/).

### Community and fit

The creator's [2026 update thread](https://www.reddit.com/r/vuejs/comments/1rjw9dw/inspira_ui_recent_updates_and_whats_next/) shows active community contributions and an emphasis on consistency and performance; it is also promotional evidence. A user's [Spline performance report](https://github.com/unovue/inspira-ui/issues/276) illustrates the extra care needed around complex third-party objects and deep reactivity. **Choose selected components** for landing pages, portfolios, product storytelling, and memorable interactions. **Avoid making it the sole design-system foundation** for dense administrative workflows or adopting many effects without considering motion preferences and low-powered devices.

After copying ShimmerButton to the local path below, share one set of effect options across callers:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import ShimmerButton from '@/components/ui/shimmer-button/ShimmerButton.vue'

const subscribed = ref(false)
const effect = {
  background: '#312e81',
  shimmerColor: '#c7d2fe',
  shimmerDuration: '4s',
  borderRadius: '0.75rem',
} as const
</script>

<template>
  <ShimmerButton v-bind="effect" @click="subscribed = !subscribed">
    {{ subscribed ? 'Subscribed' : 'Follow updates' }}
  </ShimmerButton>
</template>
```

## 4. PrimeVue

### Components and current product boundary

The live documentation identifies **PrimeVue 5.0.5**. Its public GitHub repository's latest release remains **4.5.5**; that older release's MIT file does not describe the license of v5. Sources: [current installation](https://primevue.dev/installation/), [public v4 release](https://github.com/primefaces/primevue/releases/tag/4.5.5), [v5 migration](https://primevue.dev/migration/v5/).

The [core catalogue](https://primevue.dev/components/) advertises 90+ components: extensive text/number/date/select controls, input grouping, forms, buttons, data tables and tree tables, lists and trees, pagination, menus, tabs, panels, splitters, overlays, dialogs, tooltips, messages, toasts, uploads, galleries, and other data presentation. DataTable is a major reason to shortlist it for sorting, filtering, selection, editing, and lazy-loaded business data. Application fetching, authorization, and persistence remain your code.

Keep the **PRO boundary** explicit. The [v5 migration guide](https://primevue.dev/migration/v5/) lists Scheduler, Charts, Text Editor, and Task Board in the PRO suite; DataGrid, Gantt, Diagram, and PDF Viewer are roadmap items there. Legacy core Chart and Editor are deprecated in v5 with removal listed for v6. It would be misleading to count every advertised future enterprise widget as a currently included core component.

### Reusable appearance, themes, and motion

Styled mode uses **primitive → semantic → component** tokens. A reusable preset changes palette, focus rings, surfaces, radii, spacing, and component details; local overrides handle exceptions. Built-in presets are **Aura** (PrimeTek's own design), **Lara** (Bootstrap-influenced), **Nora** (restrained enterprise styling), and **Material** (Material Design 2). Each supports light/dark configuration. The v5 defaults assume a 16px document root; `*-compat` presets retain the older 14px baseline. Extending presets in code is distinct from buying the visual Theme Designer. See [styled theming](https://primevue.dev/theming/styled/).

Severity, size, outlined/text/rounded, and other component props reuse predefined appearances. **Unstyled mode is real**: it omits the default token styles, globally or per component. Pass Through supplies attributes/classes to internal sections so a separate theme can reuse your own CSS framework. The existing component structure and behavior still apply. See [unstyled mode](https://primevue.dev/theming/unstyled/). Built-in motion uses reusable enter/leave classes and keyframes; customize those globally or for a component according to the [animation guide](https://primevue.dev/guides/animations/).

### Architecture, Vue, and Vapor

Expect the PrimeVue plugin/configuration, optional overlay services, styles or a replacement unstyled theme, and any specialized component dependencies. Nuxt integration is available, but Nuxt and Tailwind are not requirements. The v5 theme and licensing options belong in application setup. The library targets Vue 3; no verified complete native Vapor distribution or dated native roadmap commitment was found. Retain VDOM boundaries, especially around slots, service-driven overlays, and directives, and test your selected 3.6 RC rather than treating Vue 3 support as Vapor certification.

### License and community

**V5 uses PrimeUI Community or Commercial terms, not MIT.** The free Community addendum requires all eligibility conditions: at most four developers, under $1M revenue or nonprofit budget, fewer than ten employees, no more than $3M external funding, and exclusion of the specified public-sector/publicly funded institutions. Eligibility is assessed at organization level; Community keys renew annually. Redistribution for other developers to build with the components requires OEM rights. These distinctions matter especially if you are building a reusable UI library rather than an end-user application. Sources: [Community addendum and general terms](https://primeui.dev/eula/community), [commercial options](https://primeui.dev/licenses/commercial).

Existing **v4 and earlier MIT releases retain their original rights**; the new terms do not retroactively relicense them. Keeping v4, however, is a separate maintenance decision from adopting current v5. PrimeTek explains the change as a way to fund maintenance in its [announcement](https://primeui.dev/nextchapter). Community reaction includes strong criticism of the licensing transition and discussion of migration/forks in this [June 2026 thread](https://www.reddit.com/r/webdev/comments/1uirspp/primevue_drops_mit_license_paywalls_chart_editor/). Earlier praise for completeness should be weighed alongside that new governance concern.

**Choose it** for form/data-heavy applications where delivered widget functionality and commercial support outweigh integration and licensing costs. **Avoid current v5** if an unrestricted MIT dependency or ordinary open-source redistribution of a component foundation is essential. Unstyled mode does not change those licensing terms.

A preset centralizes color reuse. This setup assumes you have obtained the appropriate v5 license key:

```ts
// main.ts
import { createApp } from 'vue'
import PrimeVue from 'primevue/config'
import { definePreset } from '@primeuix/themes'
import Aura from '@primeuix/themes/aura'
import App from './App.vue'

const BrandPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '{indigo.50}', 100: '{indigo.100}', 200: '{indigo.200}',
      300: '{indigo.300}', 400: '{indigo.400}', 500: '{indigo.500}',
      600: '{indigo.600}', 700: '{indigo.700}', 800: '{indigo.800}',
      900: '{indigo.900}', 950: '{indigo.950}',
    },
  },
})

createApp(App).use(PrimeVue, {
  license: 'YOUR_VALID_PRIMEUI_KEY',
  theme: { preset: BrandPreset },
}).mount('#app')
```

```vue
<script setup lang="ts">
import { ref } from 'vue'
import Button from 'primevue/button'

const count = ref(0)
</script>

<template>
  <Button severity="primary" outlined @click="count++">Saved {{ count }}</Button>
</template>
```

## 5. Nuxt UI

### Components, Vue support, and license

**Nuxt UI 4.12.0** was the current release checked. The v4 merger brought the former Pro offering into the free **MIT** package. Its scope extends from inputs, form validation integrations, selects, date controls, dialogs, menus, navigation, tables, and feedback to dashboard layouts, headers/footers, pricing sections, content/prose, and chat interfaces. The October release adds a Chart component backed by an optional TanStack Charts dependency. It is more application-ready than a headless primitive set without pretending to implement every specialist widget itself. Sources: [v4 announcement](https://nuxt.com/blog/nuxt-ui-v4), [4.12 release](https://github.com/nuxt/ui/releases/tag/v4.12.0), [MIT declaration and optional peers](https://github.com/nuxt/ui/blob/v4/package.json).

Despite the name, **Nuxt is optional**. The official [Vue installation](https://ui.nuxt.com/docs/getting-started/installation/vue) supports Vite and Inertia, using the UI Vite plugin, Vue application plugin, stylesheet imports, and app wrapper. Nuxt's module automates much of that. It targets current Vue 3 applications; neither the package name nor the latest stable Vue dependency establishes certification of all 3.6 prerelease paths.

### Reusable appearance, themes, and motion

Nuxt UI is a **styled Reka-based system tied to Tailwind CSS 4**. Semantic colors such as primary, secondary, success, warning, error, info, and neutral are mapped to palettes; surface/text/border tokens adapt to light/dark mode. Tailwind Variants supplies reusable base classes, named styling slots, variants, compound variants, and defaults. Application configuration changes a component family globally, while `ui` and `class` customize one instance. Sources: [design system](https://ui.nuxt.com/docs/getting-started/theme/design-system), [component customization](https://ui.nuxt.com/docs/getting-started/theme/components).

Its default light/dark design and palette selection are not a named multi-design theme collection like Aura/Lara. Build a distinct brand through semantic colors, CSS variables, typography, radius, and shared component recipes. Motion also has shared easing tokens; enter/exit and loading behavior use the documented easing roles, and component recipes allow more specific changes. There is no general-purpose unstyled switch equivalent to PrimeVue's; use Reka directly if presentation ownership is the goal.

### Architecture and Vapor

The toolkit adds conventions for configuration, providers, generated/auto imports, icons, color mode, and build-time styling. Advanced components introduce optional integrations such as a table engine, editor, or content renderer. This is useful coordination, but a real dependency and tooling commitment. It does not require hosting on a specific platform.

**Vapor has a public tracking issue with partial success**, not complete support. In an October 2026 [maintainer update](https://github.com/nuxt/ui/issues/6395), Nuxt 4.6 with Vue 3.6.0-rc.10 no longer has the original crash, and many props/events/models/slots work. Reka `as-child` triggers still fail across the boundary; that update also reports builds involving Nuxt Content/MDC as problematic. Those are results on that specific stack, not a statement that the same failures necessarily persist on RC.15. No complete native Vapor build or release date is established.

### Community and fit

Users in the [customization discussion](https://www.reddit.com/r/vuejs/comments/1obu6yk/looking_for_a_customizable_typescriptfriendly_vue/) recommend the Tailwind-based customization and now-free breadth. Another user's [fresh-app loading report](https://github.com/nuxt/ui/issues/6296) raises development startup/dependency concerns; development module loading is not the same metric as production bundle size.

**Choose it** for cohesive SaaS products, content sites, dashboards, or Nuxt teams already happy with Tailwind. **Avoid it** if preserving an UnoCSS-only build, removing opinionated component styling, or shipping a guaranteed pure Vapor bundle is a hard requirement. Its default design is adaptable but assumes you want a coordinated product UI.

In a Nuxt application with the UI module and root `UApp` already configured, generated imports are intentional:

```vue
<script setup lang="ts">
import { ref } from 'vue'

const selected = ref(false)
</script>

<template>
  <UButton color="primary" variant="soft" size="sm" @click="selected = !selected">
    {{ selected ? 'Following' : 'Follow' }}
  </UButton>
</template>
```

The same shared `primary` mapping and `soft` recipe apply throughout the app; the [Button API](https://ui.nuxt.com/docs/components/button) documents the individual choices.

## 6. Vuetify

### Components and current version

The current release checked was **4.3.3**, so a November 2026 evaluation should not stop at Vuetify 3. It remains an extensive Material-oriented system: app layouts, grids, navigation drawers and bars, lists, cards, buttons, data tables, virtual scrolling, trees, forms, inputs, selects, date controls, uploads, dialogs, menus, tooltips, snackbars, steppers, and media. Check whether an advanced component is in stable exports or Labs before planning around it. Sources: [release](https://github.com/vuetifyjs/vuetify/releases/tag/v4.3.3), [documentation](https://vuetifyjs.com/en/).

### Reusable appearance, themes, and motion

Color roles and on-colors feed CSS variables and reusable utility classes. Components share density, size, elevation, roundedness, and appearance variants. The defaults system and scoped defaults providers let you configure whole families or named aliases without repeating props. This is powerful reuse, but the underlying component anatomy and Material interaction assumptions remain. See [global defaults](https://vuetifyjs.com/en/features/global-configuration/).

Built-in **light** and **dark** themes cover surface/color schemes, with **system** following the user's preference. Register additional named themes in `createVuetify`, and use `useTheme` or a theme provider to select them. A separate **blueprint** configures component defaults and related design choices: the documented **MD1, MD2, and MD3** blueprints correspond to successive Material designs, rather than three unrelated color palettes. Custom blueprints are supported. Sources: [theme guide source](https://github.com/vuetifyjs/vuetify/blob/master/packages/docs/src/pages/en/features/theme.md), [blueprints](https://github.com/vuetifyjs/vuetify/blob/master/packages/docs/src/pages/en/features/blueprints.md).

Reusable fade, scale, slide, scroll, and expand transitions are exposed as components and transition props; helpers support custom transitions. Current theme switching can also use the browser View Transition API. See [transition guide](https://github.com/vuetifyjs/vuetify/blob/master/packages/docs/src/pages/en/styles/transitions.md). There is **no general unstyled mode in the main Vuetify suite**; removing its CSS is not equivalent to adopting headless primitives.

### Architecture, Vue, Vapor, and license

Expect `createVuetify`, shared services, stylesheet/build integration, and `VApp`/layout conventions for application shells. Router and icon integrations are configurable, rather than a requirement to use a particular backend or state store. Material styling can be customized substantially, but deeply different component anatomy may require more work than a headless solution.

The current [manifest](https://github.com/vuetifyjs/vuetify/blob/master/packages/vuetify/package.json) declares Vue `^3.5.0 || ^3.6.0-0` and **MIT**. That is explicit prerelease range acceptance. **Native Vapor is not established**: core components such as [VBtn](https://github.com/vuetifyjs/vuetify/blob/master/packages/vuetify/src/components/VBtn/VBtn.tsx) are render-function/TSX components. Treat them as VDOM dependencies through interop. No dated commitment to convert the whole main suite was found.

### Community and fit

The [user comparison discussion](https://www.reddit.com/r/vuejs/comments/1in4tca/) reflects the familiar split: breadth and predictable design are attractive, while customization can be contentious. Maintainer participation discusses improved CSS override mechanisms. Current [release notes](https://github.com/vuetifyjs/vuetify/releases/tag/v4.3.3) show continuing fixes and an explicit appeal for sponsorship; long-running maturity does not remove funding dependence.

**Choose it** when Material is a deliberate design choice, especially for a broad application whose team values consistent defaults. **Avoid it** when every component must have a highly unusual brand-specific structure, when you want minimal global framework integration, or when you require native Vapor. A recolored Material kit is not automatically the lowest-cost route to a completely different design language.

With the Vuetify plugin installed, component variants remain concise:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { VBtn } from 'vuetify/components'

const count = ref(0)
</script>

<template>
  <VBtn color="primary" variant="tonal" density="compact" @click="count++">
    Approved {{ count }}
  </VBtn>
</template>
```

## 7. Quasar

### Components and delivery model

**Quasar UI 2.35.4** was released on the research date. It combines a large component collection with application tooling: buttons, inputs, form validation, selects, date/time controls, tables, trees, virtual scrolling, dialogs, notifications, drawers, tab panels, steppers, carousels, uploaders, and a rich-text editor. Plugins, directives, utilities, and touch interactions extend the suite. Sources: [component catalogue](https://quasar.dev/components/), [current release](https://github.com/quasarframework/quasar/releases/tag/quasar-v2.35.4).

Its distinctive benefit is **one application architecture for multiple delivery targets**. Quasar CLI supports web app modes and integrations for mobile through Capacitor/Cordova, desktop through Electron, and browser extensions. Those are web-based UI delivery mechanisms, not the same thing as a platform-native widget library. See [framework introduction](https://quasar.dev/introduction-to-quasar/).

### Reusable appearance, themes, and motion

Quasar is styled and Material-influenced. Brand roles include primary, secondary, accent, positive, negative, warning, and info, with Sass/CSS variables and runtime color utilities. Props and utility classes reuse the palette; button options include flat/outline/rounded/dense/size choices. Reuse shared defaults through your own small application wrappers where APIs differ between components. See [color system](https://quasar.dev/style/color-palette/).

The supported visual starting point is the Quasar design in **light and dark modes**. Do not confuse platform-aware behavior with separate iOS and Material theme distributions from older Quasar generations. The [Theme Builder](https://quasar.dev/style/theme-builder/) exports brand color choices, and Sass variables customize dimensions and other styling. There is no suite-wide unstyled mode or packaged set of unrelated visual designs.

Motion reuse is unusually broad: components accept named show/hide or previous/next transitions such as fade, scale, slide, and jump, and optional Animate.css-derived animations can be selectively included. Sources: [component transitions](https://quasar.dev/options/transitions/), [animation catalogue](https://quasar.dev/options/animations/). This gives reusable interaction motion without requiring a custom animation system for every page.

### Architecture, Vue, Vapor, and license

Quasar UI targets Vue 3 and is **MIT**; its current development manifest references stable Vue 3.5.45. The complete CLI introduces boot files, configuration, build modes, and layout conventions. You can instead install the UI in an existing Vite app. However, the current [Vite plugin guide](https://quasar.dev/start/vite-plugin/) explicitly says SSR/SSG are supported through Quasar CLI, not that standalone plugin; its v2 plugin also has specific Vite/Node/Quasar minimums. This is a significant architecture constraint for an existing SSR stack.

**Vapor:** no complete native build or dated conversion commitment was found in the reviewed documentation and issue search. Quasar's render-oriented components and directives should remain on the VDOM side. The CLI's Vue 3 support does not imply its compiler configuration, directives, or plugins are native Vapor-compatible.

### Community and fit

In [discussion #18211](https://github.com/quasarframework/quasar/discussions/18211), long-term users praise the framework's completeness while questioning roadmap visibility and maintenance capacity. The November release demonstrates continued maintenance, so that discussion should not be presented as evidence that the project is abandoned.

**Choose it** when multi-target delivery, app infrastructure, and ready-made interactions save more time than adopting its conventions costs. **Avoid it** when you need only a couple of controls inside an existing SSR application or when a completely custom visual language and pure Vapor are overriding requirements.

With Quasar's plugin/CSS and selected components configured, the same named transitions can be reused across overlays:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { QBtn, QCard, QCardSection, QDialog } from 'quasar'

const open = ref(false)
</script>

<template>
  <QBtn color="primary" outline label="Details" @click="open = true" />
  <QDialog v-model="open" transition-show="scale" transition-hide="scale">
    <QCard>
      <QCardSection>Deployment details</QCardSection>
      <QBtn flat label="Close" @click="open = false" />
    </QCard>
  </QDialog>
</template>
```

## 8. Element Plus

### Components, version, and license

**Element Plus 2.14.8** was the release checked. This is the Vue 3 successor to Element UI, not the old Vue 2 package. It offers a particularly broad desktop/admin collection: form layouts and validation, autocomplete, cascaders, number/tag/OTP inputs, date/time/color controls, selects and transfer controls, tables and virtualized tables, trees and virtualized trees, pagination, descriptions/statistics, navigation, steps, tabs, dialogs, drawers, tours, uploads, messages, and notifications. There is no general charting or cross-platform app framework attached. Sources: [catalogue](https://element-plus.org/en-US/component/overview.html), [2.14.8 release](https://github.com/element-plus/element-plus/releases/tag/2.14.8).

The [package manifest](https://github.com/element-plus/element-plus/blob/dev/packages/element-plus/package.json) declares Vue `^3.3.7` and **MIT**. It therefore targets current stable Vue 3; this stable range is not a blanket promise about 3.6 prereleases.

### Reusable appearance, themes, and motion

Appearance is supplied by **theme-chalk**, with BEM classes, Sass maps, and CSS custom properties. Semantic primary/success/warning/danger/info roles are reusable across controls. Button `type`, `plain`, `round`, `dashed`, size, and other props reuse existing recipes; global/provider settings standardize supported defaults. Removing a CSS import is not a fully designed headless mode. See [Button API](https://element-plus.org/en-US/component/button.html).

There is a default light design and an opt-in **dark variable stylesheet**, rather than a menu of entirely different design systems. Customize a few tokens in CSS or regenerate the Sass variable map for a coherent palette and its derived shades. The newest release adds a documentation theme editor that can preview and export palettes. A single primary-color override alone may not update every derived shade. Source: [theming and editor](https://element-plus.org/en-US/guide/theming.html).

Reusable motion includes named fade/zoom classes and `ElCollapseTransition`. They fit ordinary Vue transitions and can be restyled through shared classes/tokens; this is functional UI motion rather than a large creative animation library. See [built-in transitions](https://element-plus.org/en-US/guide/transitions.html).

### Architecture and Vapor

You can register components globally or import them on demand. Styling imports, CSS namespace, locale/configuration providers, teleported overlays, and date/form conventions are the main integration surfaces. The library does not force a router, state store, server, or app CLI, but its existing DOM structure is a practical constraint for radically different layouts.

**Vapor:** no native suite or dated support commitment was found. [Issue #21886](https://github.com/element-plus/element-plus/issues/21886) asks about it, but its automated closure for issue formatting is not a compatibility answer. Treat the suite as a VDOM dependency and validate any mixed-rendering use.

### Community and fit

One consultancy's [firsthand production account](https://techradar.iits-consulting.de/languages-and-frameworks/lf_element_plus/) describes successful large-scale usage alongside documentation, upgrade, and accessibility difficulties. It reports experience mainly from 2023–2024, so it is not an audit of 2.14.8. A newer [form-error accessibility report](https://github.com/element-plus/element-plus/issues/24673) and the latest release's accessibility fixes show why specific controls still merit review. English docs exist, while much issue discussion occurs in Chinese; whether that matters depends on the team.

**Choose it** for established desktop business interfaces, particularly where the team already understands its controls. **Avoid it as an unquestioned default** for a distinctive consumer brand, mobile-first interaction, strict accessibility acceptance without testing, or native Vapor requirements.

After importing Element Plus CSS once in application setup:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { ElButton, ElConfigProvider } from 'element-plus'

const count = ref(0)
</script>

<template>
  <ElConfigProvider size="small">
    <ElButton type="primary" plain @click="count++">Confirmed {{ count }}</ElButton>
  </ElConfigProvider>
</template>
```

## 9. Naive UI

### Components, version, and license

**Naive UI 2.45.3** was the version checked. Its 90+ components include extensive forms and validation, inputs, select/cascader/tree-select controls, date/time controls, uploads, data tables, trees, virtualized lists, menus, tabs, cards, statistics, dialogs, drawers, messages, notifications, loading states, and application layout pieces. It is TypeScript-oriented and exposes typed configuration and data APIs. Sources: [project overview](https://github.com/tusen-ai/naive-ui/blob/main/README.md), [changelog](https://github.com/tusen-ai/naive-ui/blob/main/CHANGELOG.en-US.md).

The package declares Vue `^3.0.0` and **MIT**. There is an additional asset exception: the Result component's Twemoji-derived graphics are **CC BY 4.0**. Do not describe the whole distribution's assets as having only MIT obligations. Sources: [manifest](https://github.com/tusen-ai/naive-ui/blob/main/package.json), [license note](https://github.com/tusen-ai/naive-ui/blob/main/README.md#license).

### Reusable appearance, themes, and motion

Naive uses generated CSS through `css-render`; callers normally do not import a separate component stylesheet. **That does not make it unstyled.** `NConfigProvider` distributes a light or `darkTheme` configuration and a typed `GlobalThemeOverrides` object. Common tokens cover primary/semantic colors, typography, border radius, and other shared styling; component overrides handle local variations. Button type/size plus secondary, tertiary, quaternary, ghost, text, and related options reuse component recipes. See [theme demo](https://github.com/tusen-ai/naive-ui/blob/main/src/config-provider/demos/enUS/theme.demo.vue) and [theme exports](https://github.com/tusen-ai/naive-ui/blob/main/src/index.ts).

The visual starting points are **light and dark**, not a collection of unrelated named designs. The theme editor and typed overrides are the supported route to your own brand. Built-in transitions and generated styles reuse theme easing/duration values; `NCollapseTransition` handles expanding content. There is no general headless switch, and forceful external CSS overrides can conflict with its generated theme styles.

### Architecture, Vue, and Vapor

Providers coordinate configuration and APIs such as messages, dialogs, and notifications; SSR requires the library's style-collection integration. Data-heavy components often accept typed arrays/column definitions and optional render callbacks, so the design is not exclusively template-driven. No specific application framework or state manager is required.

**A key 2026 correction:** since 2.45.0 the package is built using `vue-jsx-vapor`, but its own [changelog](https://github.com/tusen-ai/naive-ui/blob/main/CHANGELOG.en-US.md) explicitly says it **still ships VDOM-based output** and needs interop in a Vapor app. A compiler/tool name is not evidence of a native distribution. The reviewed material supplies no native release date.

### Community and fit

The build transition generated concrete regression reports: [missing tab labels](https://github.com/tusen-ai/naive-ui/issues/8211), [duplicate generated keys](https://github.com/tusen-ai/naive-ui/issues/8232), and [tree/spinner update failures](https://github.com/tusen-ai/naive-ui/issues/8218). These are user reports, not this review's reproductions. Another [theme-layer discussion](https://github.com/tusen-ai/naive-ui/issues/6828) illustrates friction between generated styles and Tailwind's cascade layers. Evaluate the exact release against representative interactions instead of assuming a minor upgrade is visually inert.

**Choose it** for a TypeScript-heavy dashboard or internal product that wants broad controls and theme configuration without Sass/Tailwind. **Avoid it** if zero runtime style generation, highly unusual DOM, pure Vapor, or a uniformly template-only extension API is required.

A typed override object centralizes the brand across a provider subtree:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { NButton, NConfigProvider, darkTheme, type GlobalThemeOverrides } from 'naive-ui'

const dark = ref(false)
const themeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#6366f1',
    primaryColorHover: '#818cf8',
    primaryColorPressed: '#4f46e5',
    primaryColorSuppl: '#6366f1',
    borderRadius: '8px',
  },
}
</script>

<template>
  <NConfigProvider :theme="dark ? darkTheme : null" :theme-overrides="themeOverrides">
    <NButton type="primary" secondary @click="dark = !dark">Toggle theme</NButton>
  </NConfigProvider>
</template>
```

## 10. Headless UI for Vue

### Components and maintenance line

The relevant package is **`@headlessui/vue` 1.7.23**, not the React package's 2.x release line. The Vue catalogue includes Menu, Listbox, Combobox, Switch, Disclosure, Dialog, Popover, RadioGroup, Tabs, and transition helpers. It covers common accessible interaction patterns well but lacks the breadth of Reka and the completed business widgets of the styled suites. Sources: [Vue documentation](https://headlessui.com/v1/vue/menu), [Vue-specific manifest](https://github.com/tailwindlabs/headlessui/blob/%40headlessui/vue%40v1.7.23/packages/%40headlessui-vue/package.json).

### Reusable appearance, themes, and motion

This is **genuinely unstyled**. There are no shipped palettes, sizes, visual variants, or theme packs. Slot state and `data-headlessui-state` expose active/selected/open/disabled states, which your own CSS or utility recipes turn into consistent appearances. Tailwind is convenient and featured in documentation but is not a runtime styling requirement. Create a reusable application wrapper if you want callers to use `intent="danger"` or similar design-system props. See [state styling](https://headlessui.com/v1/vue/menu#styling-different-states).

`TransitionRoot` and `TransitionChild` coordinate nested animations; reusable enter/leave class sets define the visual treatment. For example, the dialog backdrop and panel can animate differently while their lifetimes remain coordinated. There is no supplied motion theme or physics engine. See [Vue transition documentation](https://headlessui.com/v1/vue/transition).

### Architecture, Vue, Vapor, and license

Compound components depend on their root context, focus management, portals, and documented rendered-element/slot contracts. Controlled inputs, labels, and form semantics remain application responsibilities around those parts. The Vue package declares Vue `^3.2.0` and **MIT**. No Nuxt, router, Tailwind build, or global state installation is inherently required.

**Vapor:** no native Vue Vapor distribution or dated plan was found in the reviewed Vue docs and issue search. Headless describes the styling contract, not the rendering engine. Its VDOM component implementation still needs interop; do not copy the React v2 feature set or API into a Vue/Vapor compatibility assessment.

### Community and fit

The long-running [“Is HeadlessUI for Vue abandoned?” issue](https://github.com/tailwindlabs/headlessui/issues/3682) documents users' concern about Vue update cadence. More recent [iOS dialog reports](https://github.com/tailwindlabs/headlessui/issues/3888) ask for fixes already made on the React side. These are reasons to scrutinize Vue-specific maintenance, not proof of an official abandonment announcement.

**Choose it** to maintain an existing Headless UI/Tailwind-based application or to solve a small, well-covered set of interactions. **Prefer evaluating Reka first for a new broad Vue design system**, because the wider primitive catalogue and Vue-focused ecosystem reduce the amount you must assemble elsewhere. Avoid Headless UI when React/Vue feature parity or a dated Vapor roadmap is essential.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Switch } from '@headlessui/vue'

const enabled = ref(false)
</script>

<template>
  <Switch v-model="enabled" class="notify-toggle" aria-label="Notifications">
    {{ enabled ? 'Notifications on' : 'Notifications off' }}
  </Switch>
</template>

<style scoped>
.notify-toggle {
  padding: 0.5rem 1rem;
  border: 2px solid currentColor;
  border-radius: 0.5rem;
  background: white;
  color: #312e81;
}
.notify-toggle[data-headlessui-state~='checked'] { background: #312e81; color: white; }
.notify-toggle:focus-visible { outline: 3px solid #2563eb; outline-offset: 3px; }
</style>
```

## 11. Oruga

### Components and current line

The Vue 3 package is **`@oruga-ui/oruga-next` 0.14.6**. Oruga sits between low-level primitives and styled enterprise suites: autocomplete, form fields, inputs, selects/listboxes, checkbox/radio/switch, date/time/datetime pickers, uploads, buttons, dropdowns, menus, tree, table, tabs, steps, pagination, modal/dialog, popover/tooltip, notifications, loading, and carousel components. Its controls supply more finished structure than Reka's smallest parts while leaving the CSS framework open. Sources: [overview](https://oruga-ui.com/documentation/), [release](https://github.com/oruga-ui/oruga/releases/tag/v0.14.6).

### Reusable appearance, themes, and motion

**No CSS is included by default.** Oruga's distinguishing feature is class mapping: global and per-component configuration can map internal parts, semantic variants, sizes, states, and positions to static or computed classes. Callers can extend or override those mappings. This is a practical way to reuse an existing Bootstrap, Bulma, or internal CSS vocabulary without rebuilding the interaction layer. It does not make the supplied component DOM arbitrary. See [configuration](https://oruga-ui.com/documentation/configuration).

The [official theme choices](https://oruga-ui.com/documentation/themes) are **Oruga** (standalone styling), **Bulma**, **Bootstrap**, and **Tailwind**. These are actual alternative styling integrations, not merely different primary colors. Theme packages supply CSS and, where needed, matching component class configuration. Sass/CSS variables cover semantic colors, spacing, radii, z-index, and animation timings. A custom theme uses the same class map and stylesheet mechanism. Framework version compatibility belongs to the selected theme package, not just the core's version.

Animations depend on the selected theme and component transition settings. The standalone theme publishes shared speed/easing variables, which provide reusable timing; using your own mappings means supplying the needed transition classes too. There is no independent scene-animation engine.

### Architecture, Vue, Vapor, and license

The [manifest](https://github.com/oruga-ui/oruga/blob/develop/packages/oruga/package.json) declares Vue `^3.0.0` and **MIT**. Use the `oruga-next` package for Vue 3, with an optional global configuration/plugin and separately chosen styles. No particular router, backend, state store, or CSS framework is required. The 0.x version means you should examine migration notes and pin deliberately.

**Vapor:** no native distribution or dated support plan was found. VNode-related utilities remain in [the core source](https://github.com/oruga-ui/oruga/blob/develop/packages/oruga/src/utils/helpers.ts); absence of CSS does not remove renderer dependence. Treat mixed rendering as an integration to verify, especially for overlays and slot-based controls.

### Community and fit

The contributor [component-test tracking issue](https://github.com/oruga-ui/oruga/issues/672) and [popover/tooltip separation proposal](https://github.com/oruga-ui/oruga/issues/1520) show active attention to testing and interaction semantics. The latest release contains related accessibility fixes. Independent, broad satisfaction evidence was limited in the reviewed sources; these contributor reports should not be presented as a popularity consensus.

**Choose it** when you want higher-level controls while retaining an existing CSS framework, particularly for Bulma/Bootstrap applications or a reusable custom theme. **Avoid it** when a maximal enterprise grid/editor catalogue, a large ready-made template ecosystem, or verified native Vapor is required.

With an appropriate theme installed, callers can share semantic variants independently of the theme's underlying classes:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OButton } from '@oruga-ui/oruga-next'

const accepted = ref(false)
</script>

<template>
  <OButton variant="primary" size="small" @click="accepted = !accepted">
    {{ accepted ? 'Accepted' : 'Accept' }}
  </OButton>
</template>
```

## 12. Vant

### Components, versions, and target

**Vant 4.10.2** is the maintained Vue 3 line checked. Its focus is **mobile web**, including buttons, fields, forms, numeric keyboards, pickers, calendars, action sheets, popups, dialogs, tab bars, pull-to-refresh, lists, swipe/carousel interactions, image preview, upload, address controls, coupons, product cards, and shopping/submission bars. This is a useful specialization for touch-oriented services and commerce. Desktop data grids and elaborate dashboard shells are not its main purpose. Sources: [project documentation](https://github.com/youzan/vant/blob/main/packages/vant/docs/markdown/home.en-US.md), [release](https://github.com/youzan/vant/releases/tag/v4.10.2).

Vant 2 targets Vue 2 and is listed as end-of-life; Vant 3 is also listed as end-of-life. Do not read an old “Vue 2 and Vue 3 supported” headline as a reason to start a new application on those lines. The current [manifest](https://github.com/youzan/vant/blob/main/packages/vant/package.json) declares Vue `^3.0.0` and **MIT**.

### Reusable appearance, themes, and motion

Vant is **styled**, with global base CSS variables and component-specific variables. Semantic colors and component type/size/plain/round/square options make common variants reusable. `ConfigProviderThemeVars` gives typed theme overrides, and `ConfigProvider` supports shared, light-only, and dark-only overrides. Base variables such as `primaryColor` require the documented global scope or root-level CSS to propagate correctly; component-specific variables can be local. Sources: [ConfigProvider and theming](https://github.com/youzan/vant/blob/main/packages/vant/src/config-provider/README.md), [Button source](https://github.com/youzan/vant/blob/main/packages/vant/src/button/Button.tsx).

The built-in choices are **light and dark** forms of the same mobile design, not a catalogue of separate visual systems. Build your own brand with those variables and local wrappers. There is no suite-wide unstyled mode. Popup transitions expose names, durations, and positions, while swipes and other touch controls have their own timing/behavior options. Reuse a shared configuration/wrapper for consistent motion rather than assuming one global animation theme controls all gestures. See [Popup API](https://github.com/youzan/vant/blob/main/packages/vant/src/popup/README.md).

### Architecture and Vapor

Import components and styles directly or use supported build/Nuxt integrations. Responsive sizing, safe-area behavior, touch interactions, and popup placement are practical mobile assumptions. Optional router integration does not impose a state manager or backend. Vant's related mini-program and other-framework projects are separate distributions, not evidence that one Vue package provides every platform target.

**Vapor:** the current components include TSX/render implementations, exemplified by [Button](https://github.com/youzan/vant/blob/main/packages/vant/src/button/Button.tsx). No native Vapor distribution or dated near-term roadmap was found. Use a VDOM boundary and validate gesture/popup interactions if hosting it in a mixed app.

### Community and fit

Most evidence reviewed was project-specific rather than broad English-language comparison commentary. The [4.10.2 release](https://github.com/youzan/vant/releases/tag/v4.10.2) explicitly responds to a user-reported package-resolution problem, showing concrete maintenance rather than proving universal satisfaction. The [community ecosystem list](https://github.com/youzan/vant/blob/main/packages/vant/docs/markdown/home.en-US.md#community-ecosystem) contains mobile app starters and theme tooling. The project's own accessibility claim is qualified as still improving; it should not be inflated into an independent audit.

**Choose it** for mobile web services, touch-oriented checkout, and commerce interfaces. **Avoid it** as the default suite for desktop administration, a uniform native mobile widget experience, or a pure Vapor application.

After importing Vant's stylesheet once in application setup, a typed provider can reuse component-specific colors:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Button as VanButton, ConfigProvider as VanConfigProvider,
  type ConfigProviderThemeVars } from 'vant'

const count = ref(0)
const themeVars: ConfigProviderThemeVars = {
  buttonPrimaryBackground: '#4338ca',
  buttonPrimaryBorderColor: '#4338ca',
}
</script>

<template>
  <VanConfigProvider :theme-vars="themeVars">
    <VanButton type="primary" round @click="count++">Added {{ count }}</VanButton>
  </VanConfigProvider>
</template>
```

## Findings across the libraries

### Styled libraries: choose the product assumptions first

**Nuxt UI is my strongest starting point for a new Tailwind-based Vue product.** It combines ordinary controls with application layouts, content, and previously paid components, with MIT source and a coordinated customization API. Nuxt is optional, so evaluate its actual plugin/dependency requirements rather than excluding it by name. Its limitations are meaningful: Tailwind 4 is an architectural choice, and Reka's current rendering constraints flow into its Vapor story.

**PrimeVue is the strongest shortlist candidate when advanced business widgets drive the decision**, particularly tables and complex forms. Its token presets and unstyled mode offer substantial flexibility. Its v5 license transition fundamentally changes the recommendation for open-source or redistributable foundations: current functionality, v4 MIT rights, Community eligibility, and OEM requirements must be evaluated separately. A cost-saving unstyled theme does not remove the commercial licensing boundary.

**Vuetify is the natural choice when Material is accepted and consistent app-wide defaults are valuable. Quasar is the stronger architecture choice when its delivery tooling is needed.** Their common strengths are coverage, shared services, and interaction conventions. Their corresponding cost is adopting more of a framework and spending more effort on a visual language far from the defaults. Quasar's standalone Vite plugin is not equivalent to its full SSR/multi-target CLI.

**Element Plus and Naive UI remain serious options for desktop business interfaces.** Element Plus suits teams already using its control and CSS conventions; Naive suits teams that prefer typed theme objects over a Sass/Tailwind pipeline. Current accessibility, styling, and upgrade concerns argue for checking the real table/form workflows, rather than choosing from component counts. Naive's `vue-jsx-vapor` build change specifically does not make it native Vapor.

**shadcn-vue belongs in the styled comparison as well as the ownership discussion.** It delivers editable presentation and behavior adapters, not just headless functionality. It is attractive when source ownership is valuable enough to fund ongoing upstream reconciliation. **Inspira UI** adds expressive visual effects to an existing foundation; **Vant** is a specialized mobile web suite. Neither should be compared to an enterprise dashboard toolkit solely by raw component count.

### Unstyled libraries: distinguish primitives from higher-level controls

**Reka is the best broad starting point here for a new custom Vue design system**, provided a VDOM dependency is acceptable. It supplies difficult interaction behavior while allowing this repository's existing UnoCSS and token conventions to remain in control. The work left to your team is substantial: visual recipes, layout, component composition, labels, disabled/error states, responsive behavior, and testing. Encapsulate it behind a small project API so callers do not repeat compound markup and upstream-specific contracts everywhere.

**Oruga is the alternative when you want more finished controls and a class-mapping seam.** Its Bulma, Bootstrap, Tailwind, and standalone themes make retaining an existing CSS vocabulary much more practical. Its DOM structure is less open than raw primitives, and its specialist-widget coverage is smaller than a large enterprise suite.

**Headless UI is reasonable for existing applications and a focused subset of interactions.** Its Vue-specific maintenance concerns and narrower catalogue make it a less compelling general greenfield foundation than Reka in this comparison. Treat the Vue and React versions as separate products when checking features and fixes.

**PrimeVue unstyled is a fourth, materially different option:** higher-level behavior with its own internal DOM and part APIs, not a collection of minimal primitives. It can reduce custom-widget work, but v5's licensing restrictions still apply. **shadcn-vue and Inspira are not unstyled simply because they copy source**, and **Naive is not unstyled simply because callers do not import CSS**.

### Reuse and theme design

Color reuse works best when semantic roles sit above actual color values. PrimeVue's token tiers, Nuxt UI's semantic palette, Vuetify's named theme roles, Naive's typed common overrides, and Vant's base/component variables all support that separation. Reka and Headless UI intentionally leave the design to you. Oruga maps semantic variants onto your framework's classes. The important choice is where the shared contract lives and whether teams will maintain it consistently.

A **color scheme**, a **visual design**, and a **variant** are different things. Light/dark is a color scheme; Aura versus Lara or Oruga's Bulma versus Bootstrap changes more of the design; outline/tonal/compact are component variants. shadcn-vue's current style registry supplies multiple structural starting points, while a base neutral palette is another independent choice. A custom primary color alone does not imply a complete custom theme.

Motion is similarly uneven. Reka and Headless UI provide state/presence coordination; Vuetify, Element Plus, Quasar, and PrimeVue provide reusable UI transitions; Nuxt UI shares easing through its design system; Inspira offers creative effects, often with per-effect APIs and dependencies. If a team needs one motion vocabulary, define duration/easing/reduced-motion rules in its own thin layer instead of assuming every imported widget follows the same global switch.

### A practical decision for this repository

This workspace already uses **UnoCSS and an explicit Vapor/VDOM package split**. On that basis, I would preserve its own semantic tokens and small component API, implement simple controls natively where appropriate, and investigate **Reka or Oruga behind documented VDOM boundaries** for complex interactions. shadcn-vue and Inspira are useful source/design references, but adopting their Tailwind infrastructure is a separate choice, not a prerequisite for component reuse. A full framework should be added only if its widget coverage or application tooling justifies its broader conventions.

If **a pure Vapor bundle is mandatory**, none of these researched distributions can currently be selected on evidence of complete native support. Build or audit the necessary primitives explicitly rather than presenting interop as a native implementation. If **mixed rendering is acceptable**, interop can still deliver useful applications; measure the resulting bundle and behavior instead of assuming Vapor's pure-runtime savings survive.

For a shortlisted library, the most informative integration exercise is a representative workflow: a validated form, a populated table/list, and a nested dialog/popover with keyboard interaction. Check reactive updates, model events, focus restoration, portals, dark mode, theme overrides, reduced motion, and SSR/hydration where used. In a Vapor application, also inspect production output for retained VDOM code and exercise slots and `as-child` boundaries. These checks decide whether the documented tradeoff works for your application; they were not executed as part of this research.
