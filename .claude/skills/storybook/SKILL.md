---
name: storybook
description: Expert knowledge for building component libraries and design systems with Storybook, the industry-standard frontend workshop for developing, testing, and documenting UI components in isolation for React, Vue, and other frameworks
last_updated: 2025-12-22T00:00:00Z
hash: 3880a14f3f33d5fd
---

# Storybook

Storybook is the industry-standard "frontend workshop" for building UI components in isolation. It functions as a living documentation site and sandbox, allowing developers to develop, test, and showcase components without the complexity of a full application.

## Core Principles

- **Isolation First** - Components render in an iframe, eliminating side effects from global CSS or state management
- **Stories as State Snapshots** - Each story captures a specific component configuration (Loading, Error, Success states)
- **Component Story Format (CSF 3.0)** - Standard based on ES6 modules, portable to testing frameworks like Jest/Vitest
- **Autodocs via Comments** - JSDoc comments automatically generate documentation tables
- **MSW for API Mocking** - Mock Service Worker intercepts network requests at browser level, no backend needed
- **Interaction Testing** - Play functions simulate user behavior using Testing Library utilities
- **Accessibility Built-in** - Axe-core integration catches WCAG violations before production
- **Figma Integration** - View designs alongside live components in the same interface
- **MDX for Storytelling** - Combine Markdown with interactive components for design system docs

## Quick Reference

### Basic Story Structure (React)

```tsx
import type { Meta, StoryObj } from '@storybook/react';
import { MyButton } from './MyButton';

const meta: Meta<typeof MyButton> = {
  title: 'Components/MyButton',
  component: MyButton,
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
  },
};

export default meta;
type Story = StoryObj<typeof MyButton>;

export const Primary: Story = {
  args: {
    label: 'Click Me',
    primary: true,
  },
};
```

### Basic Story Structure (Vue 3)

```ts
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import MyButton from './MyButton.vue';

const meta: Meta<typeof MyButton> = {
  title: 'Components/MyButton',
  component: MyButton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof MyButton>;

export const Default: Story = {
  render: (args) => ({
    components: { MyButton },
    setup() {
      return { args };
    },
    template: '<MyButton v-bind="args" />',
  }),
  args: {
    label: 'Vue Button',
    size: 'medium',
  },
};
```

## Topics

### Setup & Configuration

- [Project Setup](./setup.md) - Installation, package.json, main.ts and preview.ts configuration
- [Publishing](./publishing.md) - Building static sites, deployment options, Chromatic vs GitHub Pages

### Documentation

- [Automatic Documentation](./autodocs.md) - JSDoc comments, ArgTypes tables, react-docgen and vue-docgen-api
- [Design System Docs](./mdx-docs.md) - MDX for storytelling, Doc Blocks, theme pages

### Testing & Quality

- [Interaction Testing](./interaction-testing.md) - Play functions, Testing Library integration, visual debugging
- [Accessibility Testing](./accessibility.md) - a11y addon, Axe-core, vision simulation, CI/CD audits
- [MSW API Mocking](./msw-mocking.md) - Mock Service Worker setup, handler configuration, edge cases

### Integration

- [Figma Integration](./figma.md) - addon-designs setup, viewing Figma in Storybook, Storybook Connect plugin

## Common Patterns

### Global Decorator (Theme Provider)

```tsx
// .storybook/preview.tsx
import { Preview } from '@storybook/react';
import { ThemeProvider } from '../src/context/ThemeContext';

const preview: Preview = {
  decorators: [
    (Story) => (
      <ThemeProvider>
        <div style={{ padding: '3em' }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};

export default preview;
```

### MSW Mock Handlers

```tsx
// Success and Error States
export const Success: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/user', () => {
          return HttpResponse.json({ name: 'Jane Doe' });
        }),
      ],
    },
  },
};

export const ErrorState: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/user', () => {
          return new HttpResponse(null, { status: 500 });
        }),
      ],
    },
  },
};
```

### Play Function for Interaction Testing

```tsx
import { expect, userEvent, within } from '@storybook/test';

export const FilledForm: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByTestId('email'), 'user@example.com');
    await userEvent.click(canvas.getByRole('button'));
    const feedback = await canvas.findByText('Welcome back!');
    await expect(feedback).toBeInTheDocument();
  },
};
```

## Framework Support

Storybook supports React, Vue, Angular, Svelte, Web Components, and more. The CSF format is framework-agnostic - only the component imports and render methods differ.

## Alternatives Comparison

| Feature | Storybook | Ladle | Histoire |
|---------|-----------|-------|----------|
| Speed | Moderate | Extremely Fast | Fast |
| Ecosystem | 1000+ Addons | Minimal | Growing |
| Frameworks | All major | React only | Vue, Svelte |
| Best For | Enterprise design systems | Prototyping | Vue-centric projects |

## Resources

- [Official Storybook Docs](https://storybook.js.org/docs)
- [Component Story Format (CSF)](https://storybook.js.org/docs/api/csf)
- [Storybook Addons](https://storybook.js.org/addons)
- [Mock Service Worker](https://mswjs.io/)
- [Chromatic](https://www.chromatic.com/)
