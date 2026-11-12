---
name: unocss
description: Configure, extend, debug, and migrate UnoCSS styling in Vue, Vite, and component libraries, including Wind4 utilities, Attributify, icons, web fonts, and Lightning CSS processing. Use for UnoCSS implementation or comparison with Tailwind CSS.
metadata:
  verified-version: "66.12.0"
  reviewed: "2026-11-11"
---

# UnoCSS

Use the project's installed version and integration as the starting point. This skill was checked against UnoCSS 66.12.0 (npm `latest` on the review date). Recheck official docs and package types when upgrading; do not silently migrate an existing Wind3 project.

UnoCSS is a utility generation engine: presets supply rules, variants, and preflights. Wind4 supplies a Tailwind v4-style vocabulary, but does not run Tailwind or guarantee identical output or plugin compatibility.

## Working approach

1. Inspect `package.json`, the lockfile, `uno.config.ts`, build integration, and stylesheet entry points. Use the existing package manager.
2. For new Wind4 setups, start with [setup.md](setup.md) and [wind4.md](wind4.md). Enable optional presets and transformers only for features actually used.
3. Keep complete utility names discoverable. Runtime concatenation such as `bg-${color}-500` requires a finite map or explicit string safelist. Regex rules match extracted candidates; regex safelists do not enumerate candidates.
4. Validate generation and production output, then inspect the browser cascade and visual behavior. Development DevTools generation can hide missing production classes.

## Read only the relevant reference

| Task | Reference |
| --- | --- |
| Vite setup, transformers, extraction, dynamic values | [setup.md](setup.md) |
| Wind4 theme schema, reset, generated variables, browser constraints | [wind4.md](wind4.md) |
| Iconify collections, sizing, coloring, accessible icons | [icons.md](icons.md) |
| Font providers, weights, Wind4 integration, self-hosting | [web-fonts.md](web-fonts.md) |
| Attribute grouping, prefixes, Vue typing, JSX limitations | [attributify.md](attributify.md) |
| Process generated layers with Lightning CSS; distinguish application CSS | [lightningcss.md](lightningcss.md) |
| Tokens, runtime themes, custom rules and variants | [custom-tokens.md](custom-tokens.md) |
| Shortcut syntax and cascade layers | [shortcuts-layers.md](shortcuts-layers.md) |
| Export a library preset and document consumer extraction | [component-libraries.md](component-libraries.md) |
| Missing CSS, inspector, development/production differences | [inspector.md](inspector.md) |
| Compare or migrate Tailwind v4 | [migration.md](migration.md) |

## Repository context

Beautiful Things uses Wind4 and exports its styles through a preset. Preserve its `bt-` aliases and CSS variables, preset-delivered defaults, and consumer extraction requirements. Read [component-libraries.md](component-libraries.md) for an implementation pattern. These are repository conventions, not universal UnoCSS requirements.

## Avoid recurring errors

- `presetUno` and `presetWind` are deprecated names for Wind3; neither bundles Icons or Attributify. The actual packages are `@unocss/preset-wind4` and `@unocss/preset-attributify` (not `@unocss/wind4` or `@unocss/attributify`).
- Wind4 includes its reset. Do not add `@unocss/reset/tailwind.css` on top of it.
- Mixed static and regex shortcuts use an **array**, never regex entries inside an object.
- UnoCSS layer order affects source order; it does not increase selector specificity. Native CSS cascade layers require `outputToCssLayers`.
- Both UnoCSS and Tailwind v4 generate utilities on demand. Avoid unsupported speed ratios, bundle-size promises, or describing Tailwind v4 as merely a PostCSS engine.

Authoritative entry points: [official packages](https://unocss.dev/presets/), [source and releases](https://github.com/unocss/unocss/releases), [interactive utility explorer](https://unocss.dev/interactive/).
