/**
 * pnpm hooks for beautiful-things.
 *
 * The workspace uses TypeScript 7 for the `tsc` CLI and exposes the TypeScript 6
 * JS compiler API to Storybook through the `typescript` alias. Vue tooling
 * continues to use the pinned TypeScript 5.9.3 API:
 *
 *   - vue-component-meta   (Storybook Vue docgen and SFC registration)
 *   - @vue/language-core   (does `require('typescript')` without declaring it)
 *   - vue-tsc              (wraps the TS5 compiler API)
 *
 * (@vue/compiler-sfc no longer loads TS itself; it is registered explicitly
 * via scripts/register-sfc-ts.cjs, which resolves the TS5 API through
 * vue-component-meta's dependency context.)
 *
 * This hook rewrites those packages to depend on an aliased TypeScript 5.9.3
 * and removes their `typescript` peers so they resolve the pinned version
 * instead of the workspace alias.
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
