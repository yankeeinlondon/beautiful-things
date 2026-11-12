# Web fonts

`presetWebFonts` (`@unocss/preset-web-fonts`) connects named font families to provider CSS and font utilities. It is useful when a project wants centralized family/weight configuration alongside its utility theme.

```ts
import { defineConfig, presetWebFonts, presetWind4 } from 'unocss'

export default defineConfig({
  presets: [presetWind4(), presetWebFonts({
    provider: 'google',
    themeKey: 'font',
    fonts: {
      sans: { name: 'Inter', weights: [400, 600, 700] },
      mono: { name: 'Fira Code', weights: [400, 600] },
    },
  })],
})
```

Use `font-sans font-semibold` or `font-mono`. In 66.12.0 the preset detects Wind4 and chooses `font` automatically; explicitly setting it makes the schema clear. Wind3 uses `fontFamily`. `extendTheme: false` disables theme integration.

## Delivery choices

Providers include Google, Bunny, Fontshare, Fontsource, Coollabs, and `none`. Font metadata can override the provider per family. `none` treats a family as already available; it does not download it. Request only required weights/styles. Default `inlineImports: true` fetches provider CSS at build time, but its font URLs may still point to a CDN; CSS inlining is not font self-hosting.

For local delivery, declare `@unocss/preset-web-fonts` directly so its `/local` subpath resolves under pnpm, and add this option **inside `presetWebFonts({...})`**:

```ts
// Import in uno.config.ts; exported by the standalone package subpath.
import { createLocalFontProcessor } from '@unocss/preset-web-fonts/local'

// Options fragment for presetWebFonts:
const localFonts = {
  processors: createLocalFontProcessor({
    cacheDir: 'node_modules/.cache/unocss/fonts',
    fontAssetsDir: 'public/assets/fonts',
    fontServeBaseUrl: '/assets/fonts',
  }),
}
```

Spread `...localFonts` into the preset options and keep a real provider such as `google`. Build-time downloads require network access on a clean cache. Ensure assets reach the final output: Vite can copy `public` before a first font download finishes. Pre-download assets before building or use the documented `onDownload` callback and Vite asset emission pattern. Set the serving URL for the deployment base, and verify a clean production build plus font requests in the browser.

For offline builds, ship previously obtained font assets and define their `@font-face` CSS explicitly. A reusable component preset should generally let the application own font downloads and global family defaults.

Sources: [providers, local processor, and Vite emission](https://unocss.dev/presets/web-fonts), [66.12.0 implementation](https://github.com/unocss/unocss/tree/v66.12.0/packages-presets/preset-web-fonts).
