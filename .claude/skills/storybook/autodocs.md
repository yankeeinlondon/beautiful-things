# Automatic Documentation

Storybook transforms JSDoc comments in your component source code into beautiful, searchable documentation. By enabling **Autodocs**, your documentation stays in sync with implementation automatically.

## How It Works

Storybook parses your component's source code and extracts:

- **TypeScript interfaces** or **Vue props** definitions
- **JSDoc comments** describing each prop
- **Default values** from your code logic
- **Type information** for generating interactive controls

This data populates the "Docs" tab with a table serving as single source of truth for developers and designers.

## React Implementation

React Storybook uses `react-docgen` to extract info from Types or Interfaces.

### Component with JSDoc Comments

```tsx
// MyButton.tsx
import React from 'react';

interface MyButtonProps {
  /**
   * Determines the visual prominence of the button.
   * @default 'secondary'
   */
  variant?: 'primary' | 'secondary' | 'outline';

  /** The text content to display inside the button. */
  label: string;

  /** Optional click handler. */
  onClick?: () => void;
}

/**
 * A versatile button component used for user actions across the platform.
 * Use this for submissions, navigation, or triggers.
 */
export const MyButton = ({
  variant = 'secondary',
  label,
  ...props
}: MyButtonProps) => {
  return (
    <button className={`btn-${variant}`} {...props}>
      {label}
    </button>
  );
};
```

### Story with Autodocs Tag

```tsx
// MyButton.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { MyButton } from './MyButton';

const meta: Meta<typeof MyButton> = {
  title: 'Atoms/MyButton',
  component: MyButton,
  tags: ['autodocs'], // This generates the 'Docs' tab automatically
};

export default meta;
type Story = StoryObj<typeof MyButton>;

export const Primary: Story = {
  args: {
    label: 'Click Me',
    variant: 'primary',
  },
};
```

## Vue 3 Implementation

For Vue, Storybook uses `vue-docgen-api` which reads the `props` definition and comments directly above them.

### Component with JSDoc Comments

```vue
<script setup lang="ts">
defineProps({
  /** The title of the card displayed in bold at the top. */
  title: {
    type: String,
    required: true,
  },

  /**
   * The image URL for the card background.
   * Supports .jpg, .png, and .webp.
   */
  imageUrl: {
    type: String,
    default: 'https://placehold.co/400',
  },

  /** Controls the corner rounding of the card. */
  rounded: {
    type: Boolean,
    default: false,
  }
});
</script>

<template>
  <div :class="['card', { 'is-rounded': rounded }]">
    <img :src="imageUrl" alt="Card background" />
    <h3>{{ title }}</h3>
  </div>
</template>
```

### Story with Autodocs Tag

```ts
// Card.stories.ts
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import Card from './Card.vue';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    title: 'Sample Card',
    imageUrl: 'https://placehold.co/400',
    rounded: false,
  },
};
```

## The ArgTypes Table

When you view the **Docs** tab, Storybook generates a table with these columns:

| Column | Description |
|--------|-------------|
| **Property** | The prop name (e.g., `variant`, `label`) |
| **Description** | The JSDoc comment you wrote |
| **Default** | The default value extracted from code |
| **Control** | Live UI (toggle, text box, color picker) to change the prop in real-time |

## Advanced JSDoc Tags

You can use additional JSDoc tags for richer documentation:

```tsx
interface AdvancedProps {
  /**
   * The size of the component.
   * @default 'medium'
   * @see {@link https://design.yourcompany.com/sizing Design System Sizing Guide}
   */
  size?: 'small' | 'medium' | 'large';

  /**
   * Accessible label for screen readers.
   * @required
   * @example "Submit form"
   */
  ariaLabel: string;
}
```

## Why This Matters

- **Zero Maintenance** - Write documentation while writing code, no separate doc files
- **Consistency** - Every component follows the same documentation structure
- **Accessibility** - Use `@link` tags to reference WCAG guidelines or design system docs
- **Designer-Friendly** - Non-technical stakeholders can understand props without reading TypeScript
- **Always Up-to-Date** - If you change a prop name or type, docs update automatically

## Best Practices

1. **Write JSDoc comments for all props** - Even if the name seems obvious
2. **Include `@default` tags** - Makes it clear what happens if a prop is omitted
3. **Use union types for enums** - `'primary' | 'secondary'` generates a select control
4. **Add component-level JSDoc** - The comment above the component definition becomes the overview
5. **Link to external resources** - Use `@see` or `@link` to reference design specs
