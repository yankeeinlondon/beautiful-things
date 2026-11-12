# Rendering-mode tests

See [Vapor mode optionality](../docs/vapor-mode-optionality.md#vitest-in-both-modes) for the complete test design and examples.

- `pnpm test` runs shared composable/tooling tests once and every component spec in both native renderers in Chromium.
- `pnpm test:vapor` and `pnpm test:vdom` select one native component project.
- `tests/support/mount.ts` mounts through a compiled SFC host using the matching app factory, without interop. It asserts the compiler target and cleans up each mount.
- Named/scoped slot fixtures live under `tests/fixtures/rendering` and compile in both modes.
- `pnpm test:browser` covers explicit mixed rendering in `tests/interop`, plus browser smoke tests. These fixtures retain their authored mode.
- `pnpm test:story` executes the same Storybook stories and interactions in both modes. Vapor stories use Storybook's VDOM host with interop.
- `pnpm test:package` builds, checks package-consumer types, and tests the published entry-point paths in both native hosts.

`BtButton`, `BtTable`, and `BtTablePagination` now all have Vapor-first source. The package build and test configuration produce their VDOM variants automatically.
