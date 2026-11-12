---
name: storybook
description: Build, document, test, and publish Storybook component libraries, with Vue 3 and Vite guidance for typed stories, slots, events, v-model, app plugins, and Vapor interop. Also covers React stories, Autodocs, MDX, MSW, accessibility, and design integrations.
metadata:
  last_verified: '2026-11-11'
  storybook_baseline: '10.6.7'
---

# Storybook

Use this skill for component stories, documentation, and browser tests. Examples target stable **Storybook 10.6.7**, verified against the npm `latest` release and official 10.6 docs on 2026-11-11. Check current releases and installed peer dependencies before future upgrades; do not treat this baseline as a permanent latest-version claim.

## Working rules

- Inspect `package.json`, the lockfile, `.storybook/`, and the project's Vite/Vitest configuration first. Keep core Storybook packages on matching versions; independently versioned integrations have their own compatibility ranges.
- Use ESM configuration and types from the installed framework package (`@storybook/vue3-vite` here; `@storybook/react-vite` for React/Vite).
- Use CSF 3 object stories with `satisfies Meta<typeof Component>` and `StoryObj<typeof meta>`. CSF Next remains a preview; check framework support before adopting its factory APIs.
- Use `storybook/test` for spies and assertions, `storybook/preview-api` for Storybook hooks, and `@storybook/addon-docs/blocks` for Doc Blocks.
- Describe meaningful states with args. A preview iframe separates the workshop from the surrounding app; it does **not** reset module singletons, plugin stores, browser storage, or every story's CSS.
- Prefer Vue examples in this repository. Vue templates, emitted events, slots, and application setup differ from React; MDX itself uses React/JSX even for Vue projects.

## Minimal Vue story

Assumes `MyButton.vue` accepts a `label` prop and declares a `click` event.

```ts
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from 'storybook/test';
import MyButton from './MyButton.vue';

const meta = {
  component: MyButton,
  tags: ['autodocs'],
  args: { label: 'Save', onClick: fn() },
} satisfies Meta<typeof MyButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Clicked: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};
```

No custom render function is needed for a props-only story. Add one when composing slots, providers, or a controlled parent.

## Read the relevant reference

| Task | Reference |
| --- | --- |
| Install, upgrade, configure Vite/preview, diagnose old APIs | [Setup](./setup.md) |
| Vue templates, slots, emits, v-model, Pinia/router, Vapor | [Vue integration](./vue-integration.md) |
| Extract props, events, slots and types; configure controls | [Autodocs](./autodocs.md) |
| Write MDX pages and render Vue stories in them | [MDX](./mdx-docs.md) |
| Play functions, lifecycle cleanup, Vitest browser tests, CI | [Interaction testing](./interaction-testing.md) |
| Axe checks, failing CI, keyboard and focus checks | [Accessibility](./accessibility.md) |
| Network mocks and deterministic loading/error states | [MSW](./msw-mocking.md) |
| Static output, hosting, visual review, composition | [Publishing](./publishing.md) |
| Figma embedding and Storybook Connect | [Figma](./figma.md) |

## Repository context

This repo already has Vue/Vite, UnoCSS, `vue-component-meta`, and the Vitest addon. Follow the existing `pnpm` scripts. Read `.storybook/main.ts`, `.storybook/preview.ts`, `vitest.storybook.config.ts`, and `tests/storybook.setup.ts` before changing setup. Preserve the SFC TypeScript registration bridge and existing UnoCSS plugin ownership; these solve project-specific integration issues.

The project pins a Vue 3.6 release candidate for Vapor. See [local Vapor notes](../../../docs/storybook-with-vapor.md) and [Vue integration](./vue-integration.md#vapor-in-this-repository) before changing its compiler or renderer. A successful Storybook build alone does not verify Vapor behavior.

## Authoritative references

- [Vue/Vite framework](https://storybook.js.org/docs/get-started/frameworks/vue3-vite)
- [Storybook 10 migration](https://storybook.js.org/docs/releases/migration-guide) and [8 → 9 migration](https://storybook.js.org/docs/releases/migration-guide-from-older-version)
- [CSF](https://storybook.js.org/docs/api/csf) and [TypeScript stories](https://storybook.js.org/docs/writing-stories/typescript)
- [Release registry](https://registry.npmjs.org/storybook/latest)
