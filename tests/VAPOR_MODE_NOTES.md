# Vapor testing

Vapor compilation and browser execution are supported with the current Vue 3.6 RC toolchain.

Run `pnpm test:browser` for native Vapor state updates, the real `BtButton`, VDOM-parent props and slots, and `BtTable` plus pagination inside a Vapor parent. The tests mount through Vue's application APIs rather than relying on a VDOM component instance proxy.

Run `pnpm test` for the existing table and composable tests, and `pnpm test:story` for all Storybook stories in Chromium.

`BtTable` and `BtTablePagination` currently compile to VDOM and require `vaporInteropPlugin` in a Vapor application. The browser interop fixture exercises their slots, reactive data and emitted pagination events. Native Vapor conversion of those components is separate component work.

See [Storybook and Vapor configuration](../docs/storybook-with-vapor.md).
