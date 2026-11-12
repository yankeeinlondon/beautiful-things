# Inspector and debugging

With the Vite integration running in development, open `/__unocss/` on the dev server's origin. In this repository start Storybook with `pnpm storybook` and use its configured port. Inspector UI details vary by version; use it to examine extracted module tokens and generated CSS rather than depending on specific panel names or keyboard shortcuts.

## Diagnose a missing style

1. **Extraction:** Is the full candidate present in scanned source? Check `.ts`/`.js` inclusion, library paths, pipeline exclusions, and dynamic interpolation.
2. **Matching:** Does the configured preset/rule recognize it? Test a concrete candidate in the inspector/playground or generator. Check Wind4 theme key names and icon collection availability.
3. **Delivery:** Is generated CSS imported into this application/Storybook entry? Does it include the required Wind4 preflights and variables?
4. **Cascade:** Inspect computed styles, selector specificity, native layers, scope, dark-mode ancestry, and reset conflicts in browser DevTools.
5. **Production:** Build and inspect the same state. Development-only generation must not be the reason it works.

## Programmatic check

```ts
import { createGenerator, presetWind4 } from 'unocss'

const uno = await createGenerator({ presets: [presetWind4()] })
const { css, matched } = await uno.generate('<div class="p-4 bg-blue-600"></div>')
console.log([...matched], css)
```

For an application problem, pass its real resolved config rather than a minimal one. A generator smoke check proves extraction/matching/output; it does not prove Vue rendering or cascade correctness.

## Optional DevTools generation

In Vite development, `virtual:unocss-devtools` watches DOM class changes so you can experiment with classes added in browser DevTools. Enable it only when useful. It can make runtime-built classes work in development even though production extraction misses them. Fix candidate discovery with complete strings or a safelist and verify a production build.

Disable the inspector through `UnoCSS({ inspector: false })` when desired. Inspector is a development tool, not a production CSS generation service.

Sources: [Inspector](https://unocss.dev/tools/inspector), [Vite DevTools behavior](https://unocss.dev/integrations/vite#edit-classes-in-devtools).
