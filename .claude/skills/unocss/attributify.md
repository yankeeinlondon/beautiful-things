# Attributify

The package is `@unocss/preset-attributify`; import `presetAttributify` from it or from `unocss`. It changes how utilities are expressed, while Wind4 (or other rules) supplies their meaning.

## Benefits and syntax

Grouping by property reduces repeated prefixes and makes a component's spacing, typography, and states easier to scan and edit independently. It can coexist with classes, allowing gradual adoption.

```ts
import { defineConfig, presetAttributify, presetWind4 } from 'unocss'

export default defineConfig({
  presets: [presetWind4(), presetAttributify()],
})
```

```html
<button
  class="app-action"
  bg="blue-600 hover:blue-700 dark:blue-500"
  text="sm white"
  p="x-4 y-2"
  rounded="lg"
  flex="~ items-center gap-2"
>
  Save
</button>
```

`~` means the attribute's own utility (`flex` here). Variant prefixes stay in values. Valueless attributes such as `<div flex rounded>` are supported in HTML/Vue, but valued attributes are easier to type and port.

## Conflicts and framework constraints

Use `presetAttributify({ prefix: 'un-', prefixedOnly: true })` when `text`, `size`, or other names could collide with element attributes or component props. Then write `un-text="sm white"` and `un-p="x-4 y-2"`. `ignoreAttributes` can exempt specific names.

These are real DOM attributes and attribute selectors, not ordinary class aliases. A Vue component must forward attributes to its styled root; multi-root components and `inheritAttrs: false` need explicit handling. Prefixing does not automatically forward attributes. Keep public component props separate from styling attributes.

For Vue, declare `@unocss/preset-attributify` directly when importing its types (for example, `pnpm add -D @unocss/preset-attributify`). A declaration file can augment native attributes:

```ts
import '@vue/runtime-dom'
import type { AttributifyAttributes } from '@unocss/preset-attributify'

declare module '@vue/runtime-dom' {
  interface HTMLAttributes extends AttributifyAttributes {}
}
```

Add explicit types for custom/prefixed attributes if needed; retain strict checking rather than adding a blanket `any` index signature. JSX turns valueless attributes into booleans; `transformerAttributifyJsx()` handles that syntax and must run before the JSX compiler. Inspect the actual emitted DOM and keep framework type checks enabled.

Runtime-built values still need extraction/safelisting. Attributify is useful for readable templates; class-based styling can be simpler for third-party components and tools that only understand `class`.

Source: [Attributify options and framework guidance](https://unocss.dev/presets/attributify).
