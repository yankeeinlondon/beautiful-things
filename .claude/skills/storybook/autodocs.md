# Autodocs and controls

Register `@storybook/addon-docs` in `main.ts`, then opt in with `tags: ['autodocs']` in component meta or globally in preview. Use `tags: ['!autodocs']` to opt out where inherited. Do not restore the old `docs.autodocs` configuration.

## Vue metadata

Use `framework.options.docgen: 'vue-component-meta'` in `main.ts` (see [setup](./setup.md)). The old `vue-docgen-api` default is deprecated in Storybook 10.6. Vue's language tools extract typed props, events, slots, and exposed members, including imported types. Verify the generated output: complex generics and compiler/tool version mismatches can still require explicit documentation.

```vue
<!-- StatusBadge.vue -->
<script setup lang="ts">
interface Props {
  /** Visible status text. */
  label: string;
  /** Semantic status; defaults to neutral. */
  tone?: 'neutral' | 'success' | 'danger';
}
withDefaults(defineProps<Props>(), { tone: 'neutral' });
</script>

<template>
  <span :data-tone="tone">{{ label }}</span>
</template>
```

```ts
// StatusBadge.stories.ts
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import StatusBadge from './StatusBadge.vue';

const meta = {
  component: StatusBadge,
  tags: ['autodocs'],
  args: { label: 'Ready' },
  argTypes: {
    tone: {
      control: 'select',
      options: ['neutral', 'success', 'danger'],
      description: 'Semantic status, also conveyed by the visible label.',
      table: { defaultValue: { summary: 'neutral' } },
    },
  },
} satisfies Meta<typeof StatusBadge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Success: Story = { args: { tone: 'success' } };
```

Keep runtime defaults in the component. `args` supplies a story value; `table.defaultValue.summary` documents a default and does not implement one. Likewise JSDoc `@default` text does not set a runtime value. Use comments that explain behavior, constraints, and event/slot payloads. For slot and event declarations, use documented `defineSlots`/`defineEmits` types; see [Vue integration](./vue-integration.md).

Controls edit serializable args. An event should be an explicit listener spy, not a text control. Slot functions, component objects, and complex service dependencies need a render wrapper or finite `argTypes.mapping`. Check imported-type resolution and tsconfig inclusion when metadata is missing; do not paper over a docgen failure with a fabricated prop table.

## React comparison

For React/Vite use `Meta`/`StoryObj` from `@storybook/react-vite` and `StoryObj<typeof meta>`. Storybook defaults to `react-docgen`; select `typescript.reactDocgen: 'react-docgen-typescript'` when needed for extraction that the default cannot handle, considering its performance cost. This React setting does not configure Vue docgen.

## Inspect the result

Check the generated Docs page, prop descriptions and defaults, union controls, and event/slot tables for a representative component. Document usage and accessibility behavior separately in MDX; auto-extraction does not provide complete usage guidance or guarantee that every type becomes a usable control.

Sources: [Autodocs](https://storybook.js.org/docs/writing-docs/autodocs), [ArgTypes](https://storybook.js.org/docs/api/arg-types), [Vue docgen](https://storybook.js.org/docs/get-started/frameworks/vue3-vite), [React TypeScript configuration](https://storybook.js.org/docs/configure/integration/typescript).
