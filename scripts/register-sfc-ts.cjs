/**
 * Registers a TypeScript loader with @vue/compiler-sfc.
 *
 * Since Vue 3.6.0-rc, `compileScript` no longer loads TypeScript on its own —
 * the embedding tool must call `registerTS()` so the SFC compiler can resolve
 * imported prop types (e.g. `defineProps<BtTableProps>()`).
 *
 * The workspace compiler is TypeScript 7, whose npm package ships only the
 * native `tsc` CLI and no JS compiler API. `.pnpmfile.cjs` therefore pins the
 * Vue language tooling (vue-component-meta, @vue/language-core, vue-tsc) to
 * the TypeScript 5.9.3 line; we resolve that same TS5 API through
 * vue-component-meta's dependency context here.
 */
const { createRequire } = require('node:module')
// Resolve through Node rather than the config bundler's ESM/CJS rewrite.
const requireFromProject = createRequire(`${process.cwd()}/package.json`)
const { registerTS } = requireFromProject('vue/compiler-sfc')

const requireFromMeta = createRequire(requireFromProject.resolve('vue-component-meta'))

registerTS(() => requireFromMeta('typescript'))
