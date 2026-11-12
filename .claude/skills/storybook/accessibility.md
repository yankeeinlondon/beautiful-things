# Accessibility testing

Register `@storybook/addon-a11y` in `main.ts`. Its axe checks work with rendered Vue and React DOM. Combine the panel with the Vitest addon to enforce results in browser tests.

## Make violations fail tests

```ts
// .storybook/preview.ts (merge with the existing preview)
import type { Preview } from '@storybook/vue3-vite';

const preview: Preview = {
  parameters: {
    a11y: {
      test: 'error',
      // Include teleported dialogs as well as the story root.
      context: 'body',
    },
  },
};
export default preview;
```

`test: 'error'` fails tests on violations, `'todo'` reports outstanding issues without failing, and `'off'` skips the check. Apply scoped overrides to a story only when intentional and explained. Opening the panel or installing the addon alone does not establish a failing CI gate; confirm with the story test command and the generated addon test annotations.

Use `parameters.a11y.context` for the axe scan context; migrate the old `element` option. Axe rules/options can be configured via `config` and `options`. Prefer the addon's maintained default rules; if supplying `options.runOnly`, understand that it replaces the selected ruleset. Do not accidentally restrict coverage to WCAG 2.0 by copying an old tag list.

## Vue example: icon button

```vue
<script setup lang="ts">
defineProps<{ label: string }>();
defineEmits<{ close: [] }>();
</script>

<template>
  <button type="button" :aria-label="label" @click="$emit('close')">
    <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24">
      <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" />
    </svg>
  </button>
</template>
```

Give the story a meaningful `label`, and assert it with `getByRole('button', { name: 'Close dialog' })`. A native disabled button uses `disabled`; `aria-disabled` alone does not suppress clicks or keyboard activation. Test custom disabled semantics explicitly when that design is required.

## Manual and interaction checks

Axe cannot prove WCAG conformance. Exercise keyboard order, visible focus, focus trapping/restoration for dialogs, screen reader names and relationships, reduced motion, and zoom/reflow. Cover light/dark themes, error states, disabled controls, and dynamic updates. Query and scan teleported content in the preview document body.

Check contrast for the applicable text size/weight and control boundaries; do not treat a single contrast ratio as a rule for every element. Avoid disabling `color-contrast` globally to silence a theme failure. If an individual check is inappropriate, scope the exception and document why.

Sources: [Storybook accessibility](https://storybook.js.org/docs/writing-tests/accessibility-testing), [axe API](https://github.com/dequelabs/axe-core/blob/develop/doc/API.md), [ARIA patterns](https://www.w3.org/WAI/ARIA/apg/).
