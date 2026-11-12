/**
 * pnpm hooks for beautiful-things.
 *
 * TypeScript 7 (the native, Go-based release) is the workspace `typescript`
 * dependency, but its npm package only ships the `tsc` CLI — it exposes no JS
 * compiler API (`ts.sys`, `ts.parseJsonConfigFileContent`, `createProgram`,
 * ...). Tooling that consumes the TypeScript JS API at runtime therefore
 * cannot use TS7 yet:
 *
 *   - vue-component-meta   (Storybook vue3 docgen: `docgen: 'vue-component-meta'`)
 *   - @vue/language-core   (does `require('typescript')` without declaring it)
 *   - vue-tsc              (wraps the TS5 compiler API)
 *
 * (@vue/compiler-sfc no longer loads TS itself; it is registered explicitly
 * via scripts/register-sfc-ts.cjs, which resolves the TS5 API through
 * vue-component-meta's dependency context.)
 *
 * This hook rewrites those packages to depend on an aliased TypeScript 5.9.3
 * (and drops their `typescript` peer, which would otherwise resolve to TS7
 * from the workspace root). Remove this hook once the Vue language tooling
 * supports the TS7 API.
 */

const TS5_ALIAS = 'npm:typescript@5.9.3'

const NEEDS_TS5_API = new Set([
  'vue-component-meta',
  '@vue/language-core',
  'vue-tsc',
])

function readPackage(pkg, context) {
  if (NEEDS_TS5_API.has(pkg.name)) {
    pkg.dependencies = {
      ...pkg.dependencies,
      typescript: TS5_ALIAS,
    }
    if (pkg.peerDependencies) {
      delete pkg.peerDependencies.typescript
    }
  }
  return pkg
}

module.exports = {
  hooks: {
    readPackage,
  },
}
