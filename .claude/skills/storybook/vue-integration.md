# Vue 3 integration

Use `@storybook/vue3-vite` for `Meta`, `StoryObj`, `Preview`, and `setup`. Examples use Composition API and TypeScript. Component names and prop contracts below are illustrative; adapt them to actual component APIs.

## Templates, args, slots, and emitted events

Props-only stories use the renderer's default render function. To compose children or slots, return a Vue component options object. Keep `args` reactive by returning it from `setup`; do not snapshot it with `{ ...args }` or destructure primitive values once.

```ts
// Card.stories.ts; Card exposes title, a select event, and header/default/footer slots
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { fn } from 'storybook/test';
import Card from './Card.vue';

const meta = {
  component: Card,
  tags: ['autodocs'],
  args: { title: 'Account', onSelect: fn() },
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithSlots: Story = {
  render: (args) => ({
    components: { Card },
    setup: () => ({ args }),
    template: `
      <Card v-bind="args">
        <template #header><h2>{{ args.title }}</h2></template>
        <p>Your account details.</p>
        <template #footer><button type="button">Manage account</button></template>
      </Card>
    `,
  }),
};
```

For scoped slots, use the component's documented payload, e.g. `<template #row="{ row }">{{ row.name }}</template>` inside the appropriate table component. Slot content is a template or function, not an ordinary prop; a JSON control cannot serialize a Vue component or slot function. To make slot text editable, add an explicit custom story arg and include it in the story's argument type. Use `argTypes.mapping` for a finite set of nonserializable choices.

Declare events with `defineEmits`. Vue listener args follow Vue's event-prop convention: `select` → `onSelect`; `update:modelValue` → `'onUpdate:modelValue'`. Use `fn()` from `storybook/test` for listeners you need to assert. Logging an automatically inferred action does not give a reliable spy for `play` assertions. For kebab-case events, check Vue's listener normalization and the inferred story type rather than inventing React callback props.

## v-model: render a controlled parent

A component emitting `update:modelValue` does not update its parent prop by itself. Show the feedback loop explicitly. This example synchronizes user input back to Storybook Controls and invokes the event spy:

```ts
// TextField.stories.ts; TextField has a string modelValue and update:modelValue event
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { useArgs } from 'storybook/preview-api';
import { expect, fn } from 'storybook/test';
import TextField from './TextField.vue';

const meta = {
  component: TextField,
  args: { modelValue: '', 'onUpdate:modelValue': fn() },
  render: function Render(args) {
    // Call Storybook hooks here, not inside Vue setup(), a watcher, or play().
    const [, updateArgs] = useArgs();
    return {
      components: { TextField },
      setup() {
        const onUpdate = (value: string) => {
          args['onUpdate:modelValue']?.(value);
          updateArgs({ modelValue: value });
        };
        return { args, onUpdate };
      },
      // The explicit listener replaces the one forwarded by v-bind.
      template: '<TextField v-bind="args" @update:modelValue="onUpdate" />',
    };
  },
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Editable: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'Ada');
    await expect(input).toHaveValue('Ada');
    await expect(args['onUpdate:modelValue']).toHaveBeenLastCalledWith('Ada');
  },
};
```

For a local-state demo that does not need Controls synchronization, put a `ref` in the wrapper's `setup()`, initialize it from args, and bind it with `v-model`. Watch external arg changes if Controls must still drive it. Do not mutate `args.modelValue` directly. Named models (`v-model:open`) use `open` and `update:open`; `defineModel()` still has this prop/event contract.

## Application plugins and dependency injection

Storybook creates its own app. Register plugins, global directives, and global components through the framework's preview setup:

```ts
// .storybook/preview.ts; Pinia is optional and must be installed to use this example
import { setup } from '@storybook/vue3-vite';
import { createPinia } from 'pinia';

setup((app) => {
  app.use(createPinia());
});
```

Create the Pinia instance inside the callback instead of sharing a module singleton. This gives each created app its own instance, but Storybook can reuse apps between renders: seed/reset story-specific stores and mock state with story lifecycle hooks or an isolated wrapper. Avoid a module-level active store that leaks between Docs stories and tests.

For Vue Router, create a router with memory history for isolated stories, give each story explicit routes and an initial location, and await readiness before asserting routed content. A history router tied to the browser URL can conflict with Storybook navigation. For i18n, install the plugin and choose deterministic locale/messages. Do not pull in application boot code that starts real authentication or network clients just to install a plugin.

For injected services, use a decorator component whose `setup()` calls Vue `provide()` with the real injection key, then renders `<story />`. Construct fixtures per instance and clean up subscriptions/timers on unmount. A Vue `setup()` lifecycle and a Storybook render/decorator hook lifecycle are different contexts.

## Teleport, asynchronous UI, and styles

- A modal using `Teleport to="body"` renders outside the story canvas. Query the preview document's body with `within(canvasElement.ownerDocument.body)` and include that content in accessibility checks. Supply custom teleport targets before mount when required, and clean up targets between tests.
- Await `findByRole`/`findByText`, user events, and meaningful state changes instead of adding fixed sleeps. Cover loading, empty, error, disabled, long text, and narrow-layout states relevant to the component.
- Use preview globals/decorators for theme and locale. `initialGlobals` selects initial values; a story's `globals` can lock a scenario. Match the library's actual CSS selectors and include its generated styles in preview and test builds.
- In this repo, use the existing UnoCSS preset and `bt-` conventions. Keep `virtual:uno.css` and the reset in preview; do not add a separate library stylesheet that bypasses the preset design.

## Vapor in this repository

The repo currently pins Vue `3.6.0-rc.14`. Vapor is a prerelease choice here, not a requirement for ordinary Vue 3 Storybook projects. Verify the installed Vue/compiler release before reusing this recipe elsewhere.

Storybook's Vue renderer uses a VDOM app. Preserve this preview registration for mixed VDOM/Vapor rendering:

```ts
import { setup } from '@storybook/vue3-vite';
import { vaporInteropPlugin } from 'vue';

setup((app) => {
  app.use(vaporInteropPlugin);
});
```

Keep the existing `@vitejs/plugin-vue` compiler configuration; do not replace the Storybook renderer with `createVaporApp()` or assume upgrading Vue converts components to Vapor. Story wrappers may use VDOM while the imported SFC uses `<script setup vapor lang="ts">`. Verify actual SFC compilation and props, slots, and events across the interop boundary in a real browser.

Read [project Vapor/build notes](../../../docs/storybook-with-vapor.md), especially the SFC TypeScript bridge. Run `pnpm test:source`, `pnpm test:browser`, `pnpm test:story`, and `pnpm build-storybook` for relevant compiler/interop changes. A jsdom/happy-dom unit test alone does not establish Vapor compiler compatibility.

Sources: [Storybook Vue framework](https://storybook.js.org/docs/get-started/frameworks/vue3-vite), [Vue v-model](https://vuejs.org/guide/components/v-model.html), [Storybook args](https://storybook.js.org/docs/writing-stories/args), [Vue 3.6 RC](https://github.com/vuejs/core/releases/tag/v3.6.0-rc.14).
