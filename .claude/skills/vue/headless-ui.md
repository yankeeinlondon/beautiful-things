# Headless UI and accessibility boundaries

Verified 2026-11-11. `@headlessui/vue` is an optional dependency, not this library's default architecture. Its Vue and React documentation describe different APIs; use the Vue documentation matching the installed release. Unstyled UI does not require Tailwind, and this repository uses UnoCSS.

Treat VNode/render-function-based headless components as VDOM dependencies unless the exact release establishes native Vapor support. Keep their own child composition inside a VDOM script-setup wrapper and install `vaporInteropPlugin` at the host app before crossing into Vapor. Expose data, events, and a small imperative API at that boundary. Avoid trying to inspect Vapor slot output as VNodes.

For an existing Vue Headless UI menu, this minimal VDOM component uses its documented slot state:

```vue
<script setup lang="ts">
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue'
</script>

<template>
  <Menu as="div">
    <MenuButton>Account</MenuButton>
    <MenuItems>
      <MenuItem v-slot="{ active }">
        <a href="/settings" :data-active="active || undefined">Settings</a>
      </MenuItem>
    </MenuItems>
  </Menu>
</template>
```

Style the resulting state using the project's preset conventions. Do not add a Tailwind config/plugin as a side effect of adopting a headless component.

Test actual keyboard and assistive behavior: initial focus, arrows/Home/End as appropriate, Escape, focus return, disabled items, accessible names, and conditional removal. Dialogs require focus containment and a label; menus use different focus behavior and are not modal dialog focus traps. Preserve semantic HTML when using `as="template"` so forwarding props/listeners has a single suitable target. A library's accessibility claims do not guarantee a custom wrapper is correct.

Sources: [Vue menu documentation](https://headlessui.com/v1/vue/menu), [Vue dialog documentation](https://headlessui.com/v1/vue/dialog), [Vue accessibility guide](https://vuejs.org/guide/best-practices/accessibility.html), [Vapor interop](https://github.com/vuejs/core/releases/tag/v3.6.0-rc.1).
