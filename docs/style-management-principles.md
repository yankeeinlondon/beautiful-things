# Style management principles

Research date: 12 November 2026. Local baseline: UnoCSS/Wind4 66.12.0, Vue 3.6.0-rc.14, and Storybook 10.6.7, as recorded in the lockfile.

This document recommends how a library containing dozens of Vue components should define, distribute, and customize its styles. It does not use the current components as design precedents. Repository configuration establishes context; official documentation, CSS specifications, and small generation experiments establish the technical findings. Recommendations describe a proposed design, not functionality already implemented. Section 16 lists where the repository differs today.

## Summary of recommendations

1. **Configure through CSS variables, component props, and themes.** Classes and slots cover what those three cannot. (Sections 1–6)
2. **Ship styled defaults and offer an explicit unstyled mode** with a written definition of what it retains. (Section 7)
3. **Deliver compiled, namespaced CSS in cascade layers.** UnoCSS is the authoring tool; an UnoCSS preset becomes an optional extra, not a requirement. (Sections 9–12)
4. **Own only the library's elements.** The application owns the reset, page layout, fonts, and theme selection. (Sections 8 and 13)
5. **Verify against the packed package and version styling as public API.** (Sections 14 and 15)

Recommendations 2 and 3 reverse earlier project guidance, which specified unstyled-by-default components and preset-only delivery. The [project guidance](../CLAUDE.md) now adopts this document as the styling direction; section 16 records what changed and what the code still has to catch up on.

Sections 1–7 describe what an application developer sees. Sections 8–13 describe how the library is built and delivered. Sections 14–16 cover verification, versioning, and the limits of this research.

## 1. Configuration model: variables, props, and themes

**Configure the library through CSS variables, component props, and themes. Treat styled versus unstyled as a separate choice.** UnoCSS supports the implementation of this model; application developers should not need to understand its internals to customize a component.

These configuration mechanisms serve different purposes and work together:

| Mechanism | What it controls | Example |
| --- | --- | --- |
| CSS variables | Individual design values for the whole app, a section, or one component | `--bt-control-radius: 0.5rem` |
| Component props | Supported choices for one component, including appearance and behavior | `size="small"`, `appearance="outline"`, `disabled` |
| Themes, built-in or user-provided | A coordinated collection of design values shared across components | A default theme or an application's custom brand theme, each with light/dark values |

A theme normally supplies values for CSS variables. Components read those variables, while props select how a particular component should look or behave. For example, a theme supplies colors for destructive actions, `tone="danger"` selects that meaning, and `appearance="outline"` selects how to present it. Changing a theme should not require changing every component's props.

Add documented class and slot options for changes that variables and props cannot cover. A class changes the styles of a designated HTML element; a Vue slot lets the app supply content. Keep these options separate from the three main mechanisms so they do not become a substitute for a coherent default design.

The library should distinguish two styling modes:

| Mode | Library supplies | Application supplies |
| --- | --- | --- |
| Styled | Behavior and default visual design, configurable through themes, variables, and props | Theme selection and any customizations |
| Unstyled | Behavior and explicitly documented CSS needed for functionality | Visual design, including focus indicators and readable colors |

Recommend styled defaults, with an explicit unstyled mode for components that promise to support it. Do not label a component unstyled merely because its stylesheet can be omitted. Section 7 defines what must remain functional and how the two modes can coexist.

The following sections develop the public configuration model first, then explain how UnoCSS, CSS delivery, and verification should support it. All example component props, theme attributes, and file arrangements are proposals, not claims about the current components.

## 2. CSS variables: individual design values

A **CSS custom property**, commonly called a **CSS variable**, has a name beginning with `--`. For example, `--bt-surface: #ffffff` defines a variable, and `background: var(--bt-surface)` uses its value. The `bt-` prefix identifies variables belonging to Beautiful Things and helps avoid name collisions with application styles.

A **design token** is a name for a reusable design choice, such as a background color, spacing amount, or corner radius. In this proposal, public design tokens are exposed as CSS variables: `--bt-surface` represents a component background color, and `--bt-radius` represents a corner radius. The token describes the design choice; the CSS variable is how components and applications share its value.

A class name such as `bt-panel` can apply several styles together: background color, text color, padding, and corner radius. This document calls that group **component styles**. (Design systems sometimes call it a recipe; that is an informal term, not a CSS or UnoCSS feature.)

Component styles read their values from tokens instead of containing them:

```css
/* Define reusable design values as CSS variables. */
:root {
  --bt-surface: #ffffff;
  --bt-text: #172033;
  --bt-radius: 0.5rem;
}

/* Group the panel's styles under one class name. */
.bt-panel {
  background: var(--bt-surface);
  color: var(--bt-text);
  padding: 1rem;
  border-radius: var(--bt-radius);
}

/* Change the values for this section and its descendants. */
.dark-section {
  --bt-surface: #172033;
  --bt-text: #f8fafc;
}
```

```html
<div class="dark-section">
  <section class="bt-panel">Panel content</section>
</div>
```

Here, `:root` sets defaults on the document's root element. CSS variables normally inherit from parent elements, so the panel receives the colors from `.dark-section`. It keeps the same `bt-panel` class. This is how an app can change appearance without rewriting the component's styles. The example omits cascade layers to focus on variables; section 11 adds rule ordering.

### Shared values and component-specific overrides

UnoCSS's `theme` object configures CSS generation. A **utility class** applies a small styling choice, such as `flex` for layout or `p-4` for padding. Mapping utilities to `var(--bt-...)` allows the browser to resolve theme values later. Changing a CSS variable requires no utility rebuild; changing which classes or rules exist does. [UnoCSS theme configuration](https://unocss.dev/config/theme)

For component-specific customization, use `var()`'s fallback argument. In this example, `var(--bt-panel-bg, var(--bt-surface))` uses the panel-specific variable if it is defined; otherwise it uses the shared surface variable:

```css
@layer bt.components {
  .bt-panel {
    background: var(--bt-panel-bg, var(--bt-surface));
    color: var(--bt-panel-text, var(--bt-text));
    border-radius: var(--bt-panel-radius, var(--bt-radius));
  }
}
```

Do not give a public override variable a default on the component root. A declaration such as `.bt-panel { --bt-panel-bg: var(--bt-surface); }` would mask a `--bt-panel-bg` that the app set on an ancestor, because a value declared on an element always replaces an inherited one.

When a component needs a working variable, for example so that variants and states can change one value used in several declarations, make it private and visibly distinct from the public names. One possible convention is a `--_bt-` prefix:

```css
@layer bt.components {
  .bt-panel {
    --_bt-panel-bg: var(--bt-panel-bg, var(--bt-surface));
    background: var(--_bt-panel-bg);
  }

  /* A variant changes the fallback; the public override still wins. */
  .bt-panel-raised {
    --_bt-panel-bg: var(--bt-panel-bg, var(--bt-surface-raised));
  }
}
```

Private variables are not part of the styling contract and may change without notice.

CSS variable aliases resolve where they are declared, before their computed values are inherited. Defining `--bt-action-bg: var(--brand)` on `:root` does not make it follow a new `--brand` declared only on a descendant. Define the mapping on each element that selects a theme, or override the purpose-named CSS variable there directly. [CSS custom property resolution](https://www.w3.org/TR/css-variables-1/#using-variables)

## 3. Component props: supported choices for each instance

A **prop** is a named input passed to a Vue component. Use props for deliberate, supported choices. A **variant** is one of those choices that changes appearance, such as size or whether a control is filled or outlined.

```vue
<!-- Proposed API illustrating separate choices. -->
<BtButton tone="danger" appearance="outline" size="small" :disabled="saving">
  Delete
</BtButton>
```

Here, `tone` chooses the meaning of the color, `appearance` chooses how it is applied, `size` chooses coordinated dimensions, and `disabled` changes interaction behavior. The active theme supplies the actual design values. This example is a design illustration, not a dependency on today's button implementation.

Prefer a small set of independent options over compound names such as `smallDarkOutlinedDanger`. Document which combinations each component supports. Consistent names should have consistent meanings across components, but a component should not expose an option that has no useful effect on it.

Props should select styles rather than write arbitrary inline colors and dimensions. For example, `size="small"` should select padding, text size, and minimum dimensions together, using the relevant CSS variables. Keep CSS variables available for applications that need different values within that supported choice. Avoid adding a prop for every CSS declaration.

Interaction states such as hovered, focused, and pressed should normally follow user interaction. Do not require apps to set cosmetic state props to keep appearance synchronized. Props such as `disabled`, `invalid`, and `loading` must have documented behavior as well as a visual treatment; a theme must not change their meaning.

In unstyled mode, behavioral props retain their behavior. Document which appearance props still expose a class or data attribute that an app can style and which have no visual effect. Where practical, preserve these selection markers across modes so apps can reuse their own styling rules.

## 4. Themes: built-in designs and user-provided designs

A **theme** is a coordinated collection of design values: colors, spacing, typography, corner radii, shadows, and motion settings. Built-in and user-provided themes should use the same documented CSS variables. A custom theme should not need to know private selectors or duplicate the library's styles.

### Built-in themes and user-provided themes

Ship a complete default theme. Let applications either extend it by changing selected values or provide a complete replacement. For an extension, omitted values come from a named base theme and the selected light/dark mode. For a complete replacement, document the required values and validate completeness before release. Never leave missing values to browser defaults accidentally.

Keep one authoritative list of design tokens—the named design choices described in section 2—with types or units, default values by mode, purposes, and supported color combinations. Generate default theme CSS, optional UnoCSS mappings, and documentation from that list. A TypeScript object or structured data file can serve this purpose; dedicated token-processing tools are optional.

CSS must be sufficient to author a custom theme. A future JavaScript theme helper may add type checking, merging, and completeness validation, but should ultimately set the same CSS variables. Specifying such a helper's exact API is a separate implementation task.

Keep **theme identity** separate from **display mode**. An application's “Acme” brand theme may provide both light and dark values. One possible markup convention is `data-bt-brand="acme"` alongside `data-bt-theme="light"` or `"dark"`; applications can also use their own brand class. Do not create a different component variant for every brand/mode combination.

For example, an app stylesheet could extend the default theme like this, after the library stylesheet has supplied its defaults:

```css
/* Illustrative values; review the complete color combinations before use. */
@layer app {
  /* Values that do not depend on light/dark: set once for the brand. */
  [data-bt-brand="acme"] {
    --bt-radius: 0.75rem;
  }

  /* Colors: set per mode, on the element that selects the mode. */
  [data-bt-brand="acme"][data-bt-theme="light"] {
    --bt-action-bg: #5b21b6;
    --bt-action-fg: #ffffff;
    --bt-action-bg-hover: #4c1d95;
  }
}
```

Color overrides belong on the same element that selects the mode, so both attributes appear on one element here. Define the corresponding dark-mode overrides as well. This small example inherits all unlisted values from the default theme; it is not a complete brand palette. Section 11 explains layer ordering.

### Theme defaults and local changes

A **theme boundary** is an element on which a theme is selected; its **subtree** is that element and its descendants. Use built-in defaults as a base, apply the chosen theme at a boundary, and make narrower changes on a section or individual component when needed. These describe the intended customization scopes, not a new rule that overrides the CSS cascade.

Two different mechanisms decide which value a component sees:

- **On one element, the cascade decides.** Place app theme values in a later CSS layer than library defaults so the app's declaration wins.
- **Between an element and its ancestors, inheritance decides.** A value declared on the nearer element replaces the inherited one, regardless of the cascade layer or specificity of the ancestor's declaration.

The second point has a practical consequence for nested themes. If an app sets brand colors only on `:root` and a section inside selects `data-bt-theme="dark"`, the library's dark defaults declared on that section replace the inherited brand colors. Apply brand color overrides to every boundary that selects a mode, as the selector in the example above does, not only to `:root`.

### Selecting a theme for a document or section

Use an HTML attribute such as `<section data-bt-theme="dark">` to select a theme for that element and its descendants. The CSS selectors `[data-bt-theme="light"]` and `[data-bt-theme="dark"]` target these boundaries. The `bt-` prefix avoids treating every unrelated `.dark` or `data-theme` element in an app as library configuration. Apps using those conventions can copy their selected mode to the library attribute.

Ship complete light and dark values for every mode-dependent CSS variable. A nested light boundary must restore all light values inside a dark section, so the light block and the dark block must declare the same set of variables. Do not implement dark mode simply by reversing a palette's light-to-dark steps, and do not require every component's styles to repeat `dark:` utilities.

Declare values that do not change with the mode, such as spacing and corner radius, once on `:root` and leave them out of the mode blocks. Repeating them on each mode boundary would silently reset an app's `--bt-radius` override whenever a section switches mode.

This small illustrative subset shows the intended shape; values are examples, not an approved palette:

```css
@layer bt.tokens {
  /* Mode-independent values: declared once, inherited everywhere. */
  :where(:root) {
    --bt-radius: 0.5rem;
    --bt-space-2: 0.5rem;
  }

  /* Mode-dependent values: the same list in each block. */
  :where(:root, [data-bt-theme="light"]) {
    color-scheme: light;
    --bt-surface: #ffffff;
    --bt-text: #172033;
    --bt-action-bg: #1d4ed8;
    --bt-action-fg: #ffffff;
    --bt-action-bg-hover: #1e40af;
  }

  :where([data-bt-theme="dark"]) {
    color-scheme: dark;
    --bt-surface: #172033;
    --bt-text: #f8fafc;
    --bt-action-bg: #93c5fd;
    --bt-action-fg: #172033;
    --bt-action-bg-hover: #bfdbfe;
  }
}
```

`:where()` keeps these selectors at zero specificity, so any app selector in the same or a later layer overrides them. The dark block comes second so that `<html data-bt-theme="dark">`, which matches both selectors, receives dark values.

Setting `color-scheme` on the boundary makes native controls and scrollbars inside it follow the mode. It applies to that element and its descendants only; mounting a component must never change the whole document's color scheme as a side effect. [CSS color-scheme](https://www.w3.org/TR/css-color-adjust-1/#color-scheme-prop)

The app decides whether to use a user's explicit choice or the operating system's preference, how to remember that choice, and how to set the theme before the browser first displays the page. The defaults above are light unless an attribute says otherwise. If the library also wants to follow the operating system when no attribute is present, offer that as a documented opt-in, for example a second stylesheet that applies the dark values to `:where(:root:not([data-bt-theme]))` inside `@media (prefers-color-scheme: dark)`. Generate it from the token list so the dark values are not maintained twice.

A future theme-provider component could coordinate variables for a section and the elements used to contain its dialogs, but should not silently change the document or local storage.

**An alternative worth evaluating: `light-dark()`.** A token can be declared once as `--bt-surface: light-dark(#ffffff, #172033)`, with each boundary setting only `color-scheme`. An unregistered CSS variable inherits its value unresolved, so the function is evaluated on the element that uses it. Nested modes then work without redeclaring colors, and a brand override written with `light-dark()` on `:root` survives a nested mode switch, which removes the caveat described under “Theme defaults and local changes”. The costs: it supports exactly two modes, applies only to colors, and needs a newer browser baseline than the explicit blocks above. This research did not test it; treat it as an option to settle together with the browser support policy in section 5.

### Teleported UI needs the same theme context

Vue Teleport changes physical DOM placement while preserving logical component relationships. CSS inheritance follows the physical DOM. A dialog teleported to `body` can therefore lose a section's theme. [Vue Teleport](https://vuejs.org/guide/built-ins/teleport.html)

Require an overlay strategy: use a theme-specific target inheriting the correct tokens where layout permits, or mirror the theme boundary and effective overrides onto an external overlay host. Copying only `data-bt-theme` is insufficient when the originating subtree also overrides brand tokens. Include stacking, clipping, server rendering, and simultaneous differently themed overlays in that contract.

## 5. Color: coordinate meaning, appearance, and interaction states

Color needs more structure than a single `primary` variable because several choices affect it independently:

| Choice | Examples | Where it belongs |
| --- | --- | --- |
| Brand palette | Blue, purple, a customer's brand colors | Theme definitions |
| Display mode | Light, dark, an optional increased-contrast design | Theme values; support operating-system forced colors separately |
| Meaning | Neutral, primary action, success, warning, danger | Shared purpose names, often selected by a `tone` prop |
| Appearance | Filled, outlined, subtle, text-only | Supported component options such as `appearance` |
| Interaction state | Default, hovered, pressed, focused, disabled | Component behavior and the corresponding state styles |

For `tone="danger" appearance="outline"`, the component selects the outlined destructive-action treatment. The theme supplies its text, background, and border values; user interaction selects its state. The application should not need to supply each color independently on every instance.

Avoid turning every possible combination into a public variable or compound prop. Define shared color roles first, then expose component-specific variables where a component has a distinct need. List supported combinations rather than assuming every component supports the full product of all choices. Share definitions across components when their meaning and contrast requirements match.

### Configure related colors together

Treat a color treatment as a set: foreground, background, meaningful border, and hover/pressed/selected values where applicable. Focus indicators need their own consideration because they may be visible against several surfaces. A background-only `color` prop cannot establish that text remains readable or that states are distinguishable.

Allow advanced individual variable overrides, but document the related values that must be reviewed together. A custom theme that changes only one member inherits the others from its base; successful inheritance does not establish sufficient contrast. Palette generation or color mixing can assist theme authors, but cannot replace checking the resulting combinations.

### Name shared design values by purpose

Organize design values into three levels. A **semantic** name describes a value's purpose: `surface` means a component background, whereas `blue-500` describes a palette entry. Keep the list of values applications are expected to override deliberately small:

| Level | Examples | Purpose |
| --- | --- | --- |
| Palette/reference values | Neutral scale, accent scale, spacing scale | Inputs used to create themes; components should rarely consume raw color steps |
| Semantic tokens | `--bt-surface`, `--bt-text`, `--bt-action-bg` | Shared roles across the library; primary theming API |
| Component overrides | `--bt-panel-bg`, `--bt-control-radius` | Targeted exceptions where a shared semantic role is insufficient |

The initial semantic vocabulary should cover:

| Family | Roles to define |
| --- | --- |
| Surfaces | Page background, component background, raised or recessed areas, and the translucent backdrop behind a dialog |
| Text | Main, muted, inverse, link |
| Borders | Decorative separator, control boundary, selected boundary |
| Actions | Background, foreground, hover background, active background |
| Feedback | Success, warning, danger, information: surface, text, and meaningful border |
| Interaction | Focus indicator, selection, disabled text/surface, invalid state |
| Non-color values | Spacing, font family/size/line height, corner radius, shadows, animation, and which overlays appear above others |

Distinguish decorative borders from boundaries needed to identify a control; they have different contrast obligations. Distinguish an accent used for filled controls from a link color. A single `primary` value is not enough to guarantee legible text in both roles.

Use complete CSS colors as public variable values, such as `#2563eb` or `rgb(37 99 235)`, rather than isolated color channels such as `37 99 235` that need to be wrapped in a color function. Other supported CSS color formats are also acceptable. Choose a browser support policy before relying on modern color functions; build tools cannot necessarily convert every new CSS feature for older browsers. The Wind4 documentation explicitly calls out its modern compatibility requirements. [Wind4 compatibility](https://unocss.dev/presets/wind4#compatibility)

Define hover, active, and foreground values deliberately. Applying opacity to a brand color or making every foreground white does not ensure contrast. Color mixing can help author a palette, but validate the final composited colors on their actual backgrounds. Keep disabled treatments recognizable and keep loading state distinct from disabled state.

### Validate color accessibility

Validate combinations, not isolated color samples. The Web Content Accessibility Guidelines (WCAG), at conformance level AA, generally require 4.5:1 contrast for normal text and 3:1 for qualifying large text. Inactive controls and other specified exceptions differ, so do not apply one ratio indiscriminately. [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

Visual information needed to identify controls and states generally needs 3:1 against adjacent colors, subject to the criterion's exceptions. Decorative borders are not automatically subject to the same requirement. Test focus appearance against the surfaces on which the component actually appears. [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

Include labels, icons, shapes, or other cues for error, success, selection, and status rather than using color alone. [WCAG use of color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)

For each default and supported custom theme, review normal, hover, active, selected, invalid, focus-visible, and disabled states. Include forced-colors/high-contrast behavior, reduced motion, keyboard use, and zoom/reflow. Prefer system colors and visible borders where forced-colors mode removes shadows or changes authored colors. [CSS forced-color adjustment](https://www.w3.org/TR/css-color-adjust-1/#forced-colors-mode)

An app that overrides token pairs assumes responsibility for checking its new combinations; provide a token-pair preview to make that practical.

## 6. Classes and slots: targeted customization

Document which rendered HTML element receives `class`, `style`, and accessibility attributes passed to a component. Vue calls attributes not declared as component props **fallthrough attributes**. It normally merges these classes and styles onto the component's single root element. Components with multiple roots or `inheritAttrs: false` must direct them explicitly. Adding a wrapper later must not silently move the element an app is styling. [Vue fallthrough attributes](https://vuejs.org/guide/components/attrs.html)

For a complex component, a **part** is a named internal element that the library deliberately makes customizable, such as its label or icon. Offer a small TypeScript-checked set of options, for example `classes: { root, label, icon, content }`, that apply app classes to those elements. Document exactly which names are supported. This is a proposed API, not an existing component feature. Preserve accessibility attributes and event behavior separately. Prefer Vue slots when an app needs to replace content rather than forcing CSS to compensate for unsuitable markup.

Vue `<style scoped>` rewrites selectors with attributes. It is useful for internal rules but does not block external global CSS or inherited variables. The added attribute also raises each selector's specificity, so `.bt-table[data-v-…]` outranks an app's plain `.my-table` class within the same layer; this is one more reason to put library rules in a layer below the app's. Parent scoped CSS can affect a child's root, while deep selectors reach internals. Do not make `:deep()` or generated scope IDs the normal customization API. CSS Modules can hide internal class names but also do not prevent inheritance or global selectors from matching. [Vue SFC CSS features](https://vuejs.org/api/sfc-css-features.html)

Keep scoped and unscoped library rules within the documented CSS layers. The library builds each component for two Vue rendering modes, Vapor and virtual DOM (VDOM). Test app-supplied classes, part options, and themes in both; this research does not establish that they behave identically.

## 7. Styled and unstyled modes

**Styled and unstyled describe whether the library supplies visual design.** Both modes can support behavioral props, app classes, and slots. Themes and appearance props affect unstyled components only where the application deliberately uses the corresponding variables or selection markers.

A **headless component** focuses on interaction behavior while leaving visual design to the app. An unstyled version of a styled component can pursue that goal, but does not automatically offer a different HTML structure or the same flexibility as a separately designed headless component.

### Specify what unstyled retains

For every component offering unstyled mode, document these responsibilities:

| Concern | Library responsibility | Application responsibility |
| --- | --- | --- |
| Interaction | State changes, keyboard handling, and behavior promised by props | Provide content and connect application actions |
| Accessibility behavior | Appropriate roles/attributes, focus movement, and accessible naming options | Supply meaningful labels and preserve semantics when replacing slot content |
| CSS required for functionality | Explicitly identified positioning, visually hidden text rules, or layout required for operation | Respect the documented structural requirements |
| Visual appearance | Omit default colors, decorative borders, shadows, typography, and appearance-related spacing | Provide the intended appearance and readable color combinations |
| Visible focus and state cues | Preserve focus behavior and expose state markers; document any retained fallback | Supply and verify visible focus, selection, error, and disabled treatments |

Classify necessary styles by their purpose, component by component. A dialog may need positioning and scroll management; it does not need the library's chosen background or corner radius to function. Visually hidden text may need CSS to remain accessible without being displayed. These are reasons to define exactly what remains, not reasons to keep arbitrary decoration in unstyled mode.

Preserve native browser focus indicators in unstyled mode. Omitting the library's visual design must not mean suppressing browser outlines and leaving keyboard users with no visible focus feedback. Applications can replace those indicators with their own visible treatment.

Keep styled and unstyled versions on the same behavioral implementation where practical. Separate functionality-related CSS from appearance CSS in the build, even if the styled entry imports both. Do not implement unstyled mode by applying `all: unset`, which would also remove defaults the component may need.

### Define how the mode is selected

A proposed `unstyled` prop can support individual instances. If application-wide defaults are later offered through a provider, define whether an instance can override them. A separate unstyled package entry can avoid loading appearance CSS for apps that use no styled components. These are API and packaging choices to settle explicitly, not existing features.

For mixed use, ensure appearance rules apply only to styled instances, for example by conditionally adding the classes that activate those rules. The presence of the styled stylesheet must not automatically decorate an unstyled instance. A runtime prop can prevent rules from matching; it does not necessarily remove those rules from the downloaded CSS.

Test unstyled behavior both with and without the styled stylesheet present. Use a small app-provided design in examples so keyboard interaction, visible focus, overlays, and state markers can be checked in a realistic usage. An unstyled mode cannot promise the final app's visual accessibility without the application's styling.

## 8. Application and library responsibilities

An application controls its whole styling environment. A library participates in an environment it does not control. Using the same utility syntax does not make their responsibilities identical. Here, a **styling contract** means the documented settings and override behavior the library promises to support. A **CSS reset** is a set of rules that removes or normalizes browser default styles.

| Application owns | Library owns |
| --- | --- |
| Global reset and document typography | Explicit element defaults needed by its own components |
| Brand and selected color scheme | Complete default themes and documented purposes for design tokens |
| Page grids, placement, outer spacing | Internal component layout, spacing, and interaction states |
| Font loading and network policy | Inheritable font tokens and system-font fallbacks |
| Theme persistence and initial server output | Reacting predictably to inherited theme values |
| App utilities and framework configuration | Complete delivery of its required CSS |
| Customization through supported options | Stable customization points and documentation of what they affect |

Avoid component-owned outer margins by default. Prefer logical properties such as `padding-inline` and `margin-block`, which follow the text's writing direction, together with flexible sizing and explicit overflow behavior. Let a component respond to the width available in its container when appropriate. Use viewport breakpoints—window widths at which layout rules change—only when the component should respond to the window instead. App breakpoint configuration should not silently redefine the library's layout behavior.

## 9. Use UnoCSS as an authoring tool with controlled output

UnoCSS calls a reusable package of generation settings a **preset**. A preset-only library supplies those settings and requires the consuming application to generate the component CSS. That is a reasonable choice when every consuming app explicitly agrees to use a compatible UnoCSS/Wind4 setup. Its cost is additional application configuration: which files to scan for class names, which preset versions to install, and how to order generated styles. Wind4 is the UnoCSS preset that supplies the Tailwind-like utility vocabulary used in this repository.

An **UnoCSS shortcut** is a class name configured to stand for a list of utilities. For example, a `bt-panel` shortcut could combine layout and appearance utilities under that one name; the shortcut name is also called an alias. UnoCSS generates CSS rules for that class. Use shortcuts for recurring component styles, and ordinary CSS where it is simpler. [UnoCSS shortcuts](https://unocss.dev/config/shortcuts)

For example, this generation configuration was checked with the installed UnoCSS version:

```ts
import { defineConfig, presetWind4 } from 'unocss'

export default defineConfig({
  presets: [presetWind4({ preflights: { reset: false } })],
  shortcuts: [
    [
      'bt-research-panel',
      'inline-flex gap-[var(--bt-space-2)] bg-[var(--bt-surface)] '
        + 'text-[var(--bt-text)] rounded-[var(--bt-radius)]',
      { layer: 'bt.components' },
    ],
  ],
  layers: { 'bt.components': -1 },
  outputToCssLayers: {
    cssLayerName: layer =>
      layer.startsWith('bt.') ? layer : `bt.generated.${layer}`,
  },
})
```

For a file containing `bt-research-panel`, the installed version emitted:

```css
@layer bt.generated.properties, bt.generated.theme, bt.components, bt.generated.default;
@layer bt.components {
  .bt-research-panel { color: var(--bt-text); border-radius: var(--bt-radius);
    background-color: var(--bt-surface); display: inline-flex; gap: var(--bt-space-2); }
}
```

The shortcut's `layer` option placed the rule in `bt.components`, and `outputToCssLayers` wrapped it in a native `@layer` and emitted the order statement. Without the shortcut-level `layer`, the rule would land in UnoCSS's `shortcuts` layer and be renamed `bt.generated.shortcuts`.

This is a generation example, not a complete library build: it still needs token definitions, content inputs, and a CSS entry. Generate library styles separately from app styles; the layer mapping above would otherwise put the app's utilities inside the library layer too.

Use ordinary CSS for complex state precedence, pseudo-elements, media queries, and accessibility adaptations when it is easier to review. `@apply` can bridge utility authoring and explicit selectors, but requires `transformerDirectives()` during the library build. Consumers should receive the resulting CSS, not unresolved directives. [UnoCSS directives transformer](https://unocss.dev/transformers/directives)

### Prefixing is only one part of isolation

Use a fixed `bt-` prefix for generated class names, public CSS variables, data attributes, and library-owned animation names. Do not offer a configurable class prefix unless component markup, CSS rules, lists of required classes, and documentation all change consistently. Prefixing a preset alone cannot rename classes already embedded in shipped JavaScript.

A local experiment illustrates the distinction:

```css
/* A bt-prefixed shortcut containing gap-2 generated this dependency: */
:root, :host { --spacing: 0.25rem; }
.bt-research-panel { gap: calc(var(--spacing) * 2); }

/* Using gap-[var(--bt-space-2)] generated this instead: */
.bt-research-panel { gap: var(--bt-space-2); }
```

**Finding:** a prefixed selector can still depend on a shared global variable. The second experiment removed that spacing dependency; it does not prove that all Wind4 utilities are isolated.

Inspect generated CSS for generic selectors, unprefixed theme variables, UnoCSS's internal `--un-*` variables, `@property` registrations that define variable behavior, and `@keyframes` animation definitions. Prefer direct `--bt-*` references or ordinary CSS for library values. If a generated rule needs other generated definitions, retain and isolate those definitions through a verified build process; do not delete them merely to make output look smaller. CSS layers control which declarations win, not variable names or registration scope.

Attributify is an UnoCSS option that expresses utilities through HTML attributes, such as `text="sm"`, instead of class names. Keep it an internal convenience, if used at all. Public component usage should not require it. Styling attributes can collide with Vue props, and a component must pass them to the intended HTML element. Class-based examples make application usage simpler. [UnoCSS Attributify](https://unocss.dev/presets/attributify)

## 10. Choose CSS delivery deliberately

CSS delivery is separate from configuration and styling mode. A styled library may ship generated CSS or a generation preset. An unstyled entry may still ship the small amount of CSS needed for functionality.

| Delivery model | Advantages | Costs and appropriate use |
| --- | --- | --- |
| Compiled stylesheet: browser-ready CSS generated by the library build | Predictable component appearance; no app source scanning or UnoCSS dependency | A full stylesheet includes unused component rules; offer separate component stylesheets when measurements justify it |
| Consumer-generated preset | App generates library styles alongside its own UnoCSS utilities | Requires compatible presets, source scanning, coverage of all states, and rule ordering; app theme settings may affect generated component styles |

The [earlier design strategy](design-strategy.md), and the project guidance until it was revised alongside this document, favored preset-only delivery. The recommendation here intentionally changes that boundary for broader reuse. The preset and the build have not been changed yet. If the project retains preset-only distribution for some consumers, the variable, prop, theme, styling-mode, and verification principles still apply; this section defines that delivery method's additional requirements.

### Preferred default: publish complete compiled CSS

Generate browser-ready component CSS during the library build so applications can use the same configuration model with plain CSS, UnoCSS, or Tailwind. Offer optional UnoCSS configuration that lets apps use library values in their own utilities; it should not be required to style library components.

Build from library production sources and explicit lists of supported variants—options such as size or emphasis—excluding stories, tests, and demo-only classes. Include default CSS variable values, component styles, and any other definitions those styles require. Do not bundle a page reset or remote font imports.

Publish a documented `beautiful-things/styles.css` entry. Vite library mode can extract imported CSS and expose it through a package subpath, but exporting a filename does not itself generate UnoCSS output. The library's generation stage must run and its output must enter the CSS build. [Vite library CSS support](https://vite.dev/guide/build#css-support)

`package.json` already exports `./styles.css`, but the file built today contains only the components' scoped `<style>` rules: no UnoCSS output, no token defaults, and no layers (see section 16). The export path exists; the complete stylesheet does not yet.

Declare CSS files in the package's `sideEffects` setting, as `package.json` already does, so the bundler knows that importing them changes appearance and must not discard the import. Publish one stylesheet for both rendering modes, or verify that the Vapor and VDOM builds emit equivalent CSS; compare rendered behavior in both modes rather than assuming compiler equivalence. Apps using server-side rendering (SSR) need CSS in the initial document through their framework's normal asset handling, without client-side utility generation.

A single stylesheet is a valid baseline for dozens of components. Measure compressed size and actual application loading before adding per-component CSS exports. **Tree shaking**, the build process that removes unused JavaScript exports, does not automatically remove unused rules from an imported stylesheet. If separate component stylesheets are offered, define how shared variables, overlays such as dialogs, and nested component styles are included without unnecessary duplication.

### Alternative: retain preset-only delivery

If consumers accept UnoCSS as a requirement, keep `presetBeautifulThings()` and document all of the following:

1. A tested UnoCSS/Wind4 compatibility range and who installs Wind4. The library preset should not silently install a second reset or overwrite generic app theme keys.
2. The exact published modules to scan, while continuing to scan the application's own files. For the present package layout, a filesystem input such as `node_modules/beautiful-things/dist/vdom/**/*.js` targets one rendering build; Vapor consumers would select `dist/vapor`. Resolve the installed path explicitly for other workspace layouts.
3. Complete class names for every variant chosen while the app is running. Scanning cannot evaluate arbitrary JavaScript expressions.
4. Delivery of CSS variable defaults and any styles not generated from shortcuts. UnoCSS calls CSS supplied directly by a preset a **preflight**; use prefixed selectors and variables for library preflights and custom rules.
5. A packed-package production test establishing that all supported states are styled.

UnoCSS calls scanning source text for utility names **extraction**. It can read files directly from disk or inspect files as they pass through the build tool. The latter, its default pipeline, does not scan ordinary `.js` and `.ts` files by default. When configuring dependency scanning through that pipeline, inspect both include and exclude filters; adding an include must not leave a conflicting dependency exclusion or remove app inputs. [UnoCSS extraction](https://unocss.dev/guide/extracting)

List the complete class names for each supported option:

```ts
const sizeClass = {
  small: 'bt-control-small',
  medium: 'bt-control-medium',
  large: 'bt-control-large',
} as const
```

The containing file must still be scanned. A **safelist** explicitly lists class names UnoCSS must generate even if scanning does not find them. Supply complete strings, or a function that returns a finite list of strings. A regular expression is not a valid safelist entry: a pattern can recognize a name that scanning has already found, but it cannot tell UnoCSS which names to generate, and in the installed version a regular expression in `safelist` throws a `TypeError` during generation. Safelisted classes are emitted even when unused. [UnoCSS safelist](https://unocss.dev/config/safelist)

Scanning an entire distributed bundle can discover every component, including ones later removed by JavaScript tree shaking. Therefore, demand-driven generation is not a guarantee of component-level CSS elimination. Verify actual output before making size claims.

Do not generate the same component styles through both a full compiled stylesheet and a full preset in one app. The recommended optional UnoCSS configuration should only add app utilities that use the library's CSS variables. If both full delivery methods are offered, tell consumers to choose one and test each independently.

## 11. Make CSS override behavior explicit

The **CSS cascade** is the browser's process for deciding which declaration wins when several rules set the same property on an element. A **cascade layer**, declared with CSS `@layer`, groups rules so their priority relative to other groups can be specified explicitly. Use `bt` as the library's top-level layer, with internal groups such as `bt.tokens`, `bt.base`, and `bt.components`. Declare a consistent internal order before loading separate component stylesheets.

The app should declare its global layer order before any participating stylesheet creates those layers:

```css
/* app.css: illustrative compiled-CSS integration */
@layer reset, bt, app, utilities;

@import "./reset.css" layer(reset);
@import "beautiful-things/styles.css";

@layer app {
  :root {
    --bt-radius: 0.75rem;
  }

  .account-area {
    --bt-action-bg: #5b21b6;
    --bt-action-fg: #ffffff;
    --bt-action-bg-hover: #4c1d95;
  }

  .account-panel {
    --bt-panel-radius: 1rem;
  }
}
```

This assumes the future library CSS already contains its `bt.*` layers. Do not wrap it in another `layer(bt)` import, which would nest those layers again. Omit the reset import if the app already supplies a layered reset. `@layer` order statements may precede CSS imports; keep the imports before ordinary style rules. The bare `beautiful-things/styles.css` specifier is resolved by the app's bundler, not by the browser.

Here `.account-area` sets colors without selecting a mode. A `data-bt-theme` boundary nested inside it would replace those colors with the library's defaults for that mode, as section 4 explains.

An app that declares no layer order still works: its own unlayered rules outrank everything in the library's layers. The explicit order matters once the app layers its own CSS, and always for the reset, because an unlayered reset outranks the library's layered component styles (section 13).

For app and library stylesheet declarations without `!important`, later layers outrank earlier layers before **selector specificity**—the priority calculated from a selector's IDs, classes, attributes, and element names—is considered. Declarations outside any layer outrank normal layered declarations. Adding `!important` reverses layer precedence; inline `style` attributes also affect priority. Avoid library `!important` and inline appearance defaults; use documented variables for individual component customization. These rules explain why app reset placement matters and why arbitrary unlayered app CSS can still disrupt a component. [CSS cascade and layer ordering](https://www.w3.org/TR/css-cascade-5/#layer-ordering)

UnoCSS's internal `layers` option only organizes generated output unless `outputToCssLayers` is enabled. Assign shortcuts/rules/preflights to their intended layers and inspect the emitted wrappers. An internal priority of `-1` alone does not guarantee that consumer utilities win. Class attribute order is not CSS precedence. [UnoCSS layers](https://unocss.dev/config/layers)

Keep documented selectors short and avoid making apps compete with long chains of classes or IDs. CSS `:where()` matches its contents without adding selector specificity, which can help keep rules easy to override. A **styling hook** is a documented customization point, such as a variable or an element that accepts an app-supplied class. Choose the mechanism according to the change:

| Intended change | Mechanism |
| --- | --- |
| Coordinated design across components | Select or extend a theme |
| One design value across an app or section | Override a shared CSS variable |
| Supported choice for one instance | Pass a component prop |
| A value specific to one component | Override a documented component CSS variable |
| Additional styling or replacement content | Use documented class options or slots |

These are complementary choices, not a universal priority order. The browser still resolves CSS declarations using the cascade and inheritance. Appearance props select component styles; they should not silently set inline values that defeat documented variable overrides. Avoid promising that an arbitrary background utility overrides every hover, selected, disabled, and loading treatment. Use related color variables or a supported appearance option to keep those states coherent.

## 12. Integrate with plain CSS, UnoCSS, and Tailwind apps

### Plain CSS

Import the compiled stylesheet and set tokens in the app stylesheet. No UnoCSS configuration or dependency scanning should be necessary. Application classes can place the component in the page; component tokens customize appearance without knowledge of internal selectors.

### UnoCSS

Use the same compiled CSS. The app runs its own UnoCSS generation for app templates. Optional shared configuration, or settings in the app's own configuration file, can map utility color names to the library's CSS variables:

```ts
// Partial application uno.config.ts; merge with the app's configuration.
theme: {
  colors: {
    'bt-surface': 'var(--bt-surface)',
    'bt-content': 'var(--bt-text)',
  },
}
```

This enables names such as `bg-bt-surface` and `text-bt-content`. Use namespaced keys rather than changing the app's `primary`, `gray`, or spacing scale. A third local generation probe confirmed that these mappings retain direct `--bt-*` references inside `color-mix()` and emit Wind4 opacity-property dependencies. Preserve those dependencies in the app's output. Recheck emitted references after upgrades so subtree tokens do not accidentally become aliases resolved only at the document root.

If the app uses native layers, map UnoCSS output into its established reset/theme/utility layers. If it keeps utilities unlayered, normal utilities will outrank library layers, but so will other unlayered app rules. Both choices require testing actual state selectors and reset interaction.

### Tailwind

Import the compiled CSS and use the same documented CSS variables. Tailwind does not interpret UnoCSS shortcuts or presets. Its source detection also relies on complete class names; importing a library does not turn UnoCSS shortcuts into Tailwind rules. [Tailwind source detection](https://tailwindcss.com/docs/detecting-classes-in-source-files)

A Tailwind v4 application can map its utility color names to the same CSS variables:

```css
@theme inline {
  --color-bt-surface: var(--bt-surface);
  --color-bt-content: var(--bt-text);
}
```

The `inline` form makes utilities reference the mapped value directly, which matters for tokens overridden below the document root. [Tailwind theme variables](https://tailwindcss.com/docs/theme#referencing-other-variables)

Declare the app's full layer order before importing Tailwind and the library. Tailwind v4 names its layers `theme`, `base`, `components`, and `utilities`; place `bt` after `base`, which holds Tailwind's reset, and before the app's component and utility layers:

```css
@layer theme, base, bt, components, utilities;

@import "tailwindcss";
@import "beautiful-things/styles.css";
```

Do not rely on familiar utility names proving equivalent Wind4 and Tailwind output. Their internal variables and generation configuration remain separate implementation details.

## 13. Own only the reset behavior the component needs

Wind4 includes a reset and enables it by default in the inspected version. Disable it for the library's compiled stylesheet with `preflights: { reset: false }`. The app may enable Wind4's reset or use another reset, but should not also import `@unocss/reset/tailwind.css` unintentionally. Theme dependency and property emission are separate options; disabling all preflights can break utility output. [Wind4 preflights](https://unocss.dev/presets/wind4#preflights)

Library base rules should target owned elements: explicit box sizing, font inheritance, border styles, and form-control defaults where necessary. Avoid document-wide `button`, `input`, `*`, heading, or link normalization. Avoid broad descendant resets that restyle arbitrary slotted content. Keep focus indicators and native behavior intact unless the component provides a tested replacement.

A library layer cannot insulate against every host stylesheet. Support no-reset and documented layered-reset environments; document how to integrate existing unlayered global resets. Do not hide that incompatibility behind progressively stronger selectors.

## 14. Use Storybook and example consuming apps to verify behavior

A **consumer fixture** is a small example app maintained as a test. It installs the packaged library and exercises the same setup an application developer would use, instead of importing component source files directly from this repository.

Storybook should demonstrate the same CSS delivery path as the supported consumer. Source-generation stories are useful while developing, but cannot prove that a published stylesheet or package extraction works.

Use the themes addon's data-attribute decorator with `data-bt-theme` for preview themes. Add side-by-side nested-theme stories separately. Changing Storybook's manager theme or canvas background alone does not exercise component tokens. [Storybook themes](https://storybook.js.org/docs/essentials/themes)

Maintain a focused matrix:

| Surface | What it establishes |
| --- | --- |
| Default light/dark, full state gallery | Semantic role and interaction coverage |
| Built-in theme, partial custom theme, and complete custom theme | Defaults, inheritance, and required values behave as documented |
| Props combined with theme and per-instance variable overrides | Supported options and customization mechanisms work together |
| All supported tone/appearance/state combinations | Color choices remain coherent and accessible |
| Unstyled alone and mixed with styled instances | Behavior and required CSS remain; default appearance does not leak |
| Nested opposing themes and teleported overlays | Theme scope follows the intended UI |
| No reset, supported reset, app utilities | Library/app cascade contract holds |
| Packed package in plain CSS, UnoCSS, and Tailwind fixtures | Distribution works outside the repository |
| One-component and broad imports, production build | CSS size and extraction behavior are measured |
| Vapor and VDOM exports | Shared appearance and forwarding behavior |

Test the final style values reported by the browser to verify which rules win and whether variables are inherited correctly. Also review layouts and state combinations visually. Exercise production output so development-time generation cannot hide missing classes. When server rendering is supported, check that the initial theme and dialogs remain correct during hydration—the step where Vue connects interactive behavior to server-rendered HTML.

Configure Storybook accessibility tests to fail where intended using `parameters.a11y.test: 'error'`, and include teleported content in the scan scope. Automated checks supplement manual keyboard, contrast, and visual checks; they do not establish complete accessibility conformance. [Storybook accessibility testing](https://storybook.js.org/docs/writing-tests/accessibility-testing)

## 15. Version styling as a public API

Document CSS variable meanings and fallbacks, appearance and behavior props, custom-theme requirements, styled/unstyled guarantees, public layer names, root/part targets, and theme attributes. Changes to those contracts can break consumers even when component prop types remain unchanged.

Keep internal shortcut composition, private variables, and DOM details private unless explicitly documented. Deprecate public token names with an intentional compatibility mapping and a removal policy. Review default palette, density, and typography changes as visible product changes even when they do not require a type-level breaking release.

Before implementing the strategy, establish these deliverables:

1. A documented configuration model covering CSS variables, props, built-in/custom themes, classes, and slots.
2. One authoritative list of design tokens named by purpose, with validated light/dark color combinations.
3. A documented delivery choice, layer order, reset policy, and supported browser baseline.
4. A build that emits complete namespaced CSS and audits generated dependencies.
5. Rules for where app-supplied classes and attributes are applied, and how dialogs and other overlays receive their theme.
6. An explicit styled/unstyled definition for each supported component, including retained CSS and accessibility responsibilities.
7. Example consuming apps and Storybook examples that test the documented behavior.

## 16. Earlier guidance, current repository state, and limits of this research

### Corrections to earlier guidance

Treat the [earlier design strategy](design-strategy.md) as historical exploration where it conflicts with the following findings. Most rows come from that document. The tree-shaking and unstyled/headless rows come from the previous version of the [project guidance](../CLAUDE.md), and the second-reset row from the Storybook preview configuration.

| Earlier claim or pattern | Correct principle |
| --- | --- |
| A preset is the essential delivery mechanism | It is one supported model; compiled CSS reduces consumer build coupling. |
| A shortcut is a design token | A shortcut groups utilities under a class name; a design token names a reusable design choice, represented here by a CSS variable. |
| A prefix provides encapsulation | It avoids selector naming collisions, not host CSS, inherited values, or generated global dependencies. |
| Regex safelists generate dynamic classes | Safelists must resolve to actual candidate strings. |
| Scanning guarantees unused component CSS disappears | Extraction and JavaScript tree shaking are different stages. |
| Layer priority `-1` guarantees app overrides | Native layers, actual layer assignment, importance, and specificity determine precedence. |
| A custom preset prefix renames the library | Compiled markup must use the same names; preset configuration cannot rewrite it retroactively. |
| A second reset is needed with Wind4 | Wind4 already supplies one; reset ownership must be explicit. |
| Flexible styling means unstyled/headless | Those are different delivery and behavior contracts. |

### Changes made to the project guidance

[CLAUDE.md](../CLAUDE.md) was revised alongside this document and now points here for styling. These are the statements it previously made and what replaced them:

| CLAUDE.md previously | Now | Section |
| --- | --- | --- |
| Components are unstyled by default | Styled by default, with an explicit unstyled mode per component | 1, 7 |
| Styles are delivered only through `presetBeautifulThings`; no global stylesheets | A compiled `styles.css` is the default; the preset is optional | 10 |
| Consumers are assumed to use Wind4 | Plain CSS, UnoCSS, and Tailwind apps are all supported | 12 |
| Dark mode through `[data-theme='dark']` or `.dark` | A library-owned `data-bt-theme` attribute | 4 |
| A single `--bt-primary` as the example token | Tokens named by purpose, defined as sets of related colors | 5 |
| Dynamic classes such as `bt-btn-${size}` are safelisted | Complete class names in a lookup object; safelist only finite string lists | 10 |
| Layer priority `-1` keeps consumer utilities ahead | Native cascade layers with a declared order | 11 |
| Unused component styles are never generated | Not guaranteed; measure the output | 10 |

### Where the repository stands today

These observations were made on the research date. They describe the starting point, not design precedents.

| Area | Current state | Relevant principle |
| --- | --- | --- |
| `beautiful-things/styles.css` | Exported and built, but contains only scoped table and pagination rules with hard-coded colors; no tokens, layers, or UnoCSS output | Sections 2, 10, 11 |
| Two style sources for one class | Names such as `bt-table` and `bt-pagination-btn` are styled both by scoped CSS in `styles.css` and by preset shortcuts | Section 10: do not deliver the same component styles twice |
| Preset `prefix` option | Shortcut names follow the option, but the safelist, the custom rule, and the CSS variables are fixed to `bt-` | Section 9: no configurable prefix |
| Preset theme keys | Unprefixed keys such as `primary` and `table-bg` are merged into the app's theme | Section 12: namespaced keys |
| Preset token defaults | Declared on `:root` and `[data-theme='dark']`, outside any layer | Sections 4 and 11 |
| Token vocabulary | `--bt-primary` plus table-specific variables; no shared surface, text, or border roles | Section 5 |
| Reset | Storybook loads Wind4's default reset and also imports `@unocss/reset/tailwind.css` | Section 13 |
| Storybook theme switch | Sets `data-theme` | Sections 4 and 14 |

### Sources and limits

The research used the repository's [UnoCSS skill](../.claude/skills/unocss/SKILL.md), [Vue skill](../.claude/skills/vue/SKILL.md), and [Storybook skill](../.claude/skills/storybook/SKILL.md), with primary sources linked alongside the relevant findings. Three local UnoCSS generation probes verified native layer output, the difference between `gap-2` and a namespaced variable reference, and semantic color mapping output. A review on the same date re-ran them against UnoCSS 66.12.0 with the same results, and added a fourth confirming that a regular expression in `safelist` throws. They did not test the proposed package architecture, browser cascade, theme contrast, or production size. Those remain implementation acceptance checks, not claims made by this document. The configuration model and styled/unstyled recommendations express the design direction developed in this discussion; they are proposals rather than requirements imposed by UnoCSS or Vue.
