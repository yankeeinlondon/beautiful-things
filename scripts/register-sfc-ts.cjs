/**
 * Registers a TypeScript loader with @vue/compiler-sfc.
 *
 * Since Vue 3.6.0-rc, `compileScript` no longer loads TypeScript on its own —
 * the embedding tool must call `registerTS()` so the SFC compiler can resolve
 * imported prop types (e.g. `defineProps<BtTableProps>()`).
 *
 * `.pnpmfile.cjs` pins the Vue language tooling to TypeScript 5.9.3.
 * Resolve that same compiler API through vue-component-meta's dependency context.
 */
const { createRequire } = require('node:module')
// Resolve through Node rather than the config bundler's ESM/CJS rewrite.
const requireFromProject = createRequire(`${process.cwd()}/package.json`)
const { registerTS } = requireFromProject('vue/compiler-sfc')

const requireFromMeta = createRequire(requireFromProject.resolve('vue-component-meta'))

registerTS(() => requireFromMeta('typescript'))
