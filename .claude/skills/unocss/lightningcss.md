# Lightning CSS processing

## Process generated UnoCSS styles

Install `pnpm add -D @unocss/processor-lightningcss` at the same release as UnoCSS. This separate package uses the native Node.js Lightning CSS build.

```ts
// uno.config.ts
import processorLightningCSS from '@unocss/processor-lightningcss'
import { defineConfig, presetWind4 } from 'unocss'

export default defineConfig({
  presets: [presetWind4()],
  processors: [processorLightningCSS({
    targets: {
      chrome: 111 << 16,
      firefox: 128 << 16,
      safari: (16 << 16) | (4 << 8),
    },
  })],
})
```

Set targets from the project's browser policy; these are illustrative. The processor transforms each non-empty generated layer, including CSS supplied by rules and preflights. It supports Lightning CSS transform options except `code` and `filename`, supplied by UnoCSS. Minification defaults to build mode only; `minify` overrides it. Layer results are exposed by the generator's CSS/layer APIs.

## Hook position and scope

The pipeline is source transformers → extraction/matching → generated layers → processors. Do not put this plugin in `transformers` or confuse it with declaration-level `postprocess`.

It can lower supported CSS syntax, prefix, and optimize generated CSS. It does not process every application stylesheet, bundle imports, or supply missing utilities. Browser targeting cannot polyfill all modern features used by Wind4. Outside Node.js it warns and leaves CSS unchanged.

## Process application styles too

For authored `.css` and Vue styles handled by Vite, configure Vite separately. Install `lightningcss` directly if importing it; `browserslist` is optional when you want query-based targets.

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'

export default defineConfig({
  plugins: [UnoCSS(), vue()],
  css: {
    transformer: 'lightningcss',
    lightningcss: { targets: { chrome: 111 << 16 } },
  },
  build: { cssMinify: 'lightningcss' },
})
```

Choose whether Vite already supplies the processing you need before enabling both paths. The UnoCSS processor is especially useful for generator/CLI consumers without a bundler CSS pass. Verify final output when combining them; avoid paying for redundant processing without a reason.

Sources: [UnoCSS processor](https://unocss.dev/processors/lightningcss), [processor lifecycle](https://unocss.dev/config/processors), [Lightning CSS usage and Vite integration](https://lightningcss.dev/docs.html), [target syntax](https://lightningcss.dev/transpilation.html).
