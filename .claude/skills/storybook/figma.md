# Figma Integration

Integrating Figma into Storybook bridges the gap between design and development. View original design files directly alongside live components without switching tabs.

## Two-Way Integration

1. **Figma in Storybook** - View Figma designs in Storybook's addon panel (using `@storybook/addon-designs`)
2. **Storybook in Figma** - View live Storybook components in Figma (using Storybook Connect plugin)

## Setting Up Figma Addon

Install the addon:

```bash
npm install @storybook/addon-designs --save-dev
```

Add it to configuration:

```typescript
// .storybook/main.ts
export default {
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-designs',
  ],
};
```

## Linking Figma Frames to Stories

Copy the URL of a Figma frame:
1. Right-click the frame in Figma
2. **Copy/Paste as** > **Copy link**
3. Add to story parameters

### React Example

```tsx
// MyButton.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { MyButton } from './MyButton';

const meta: Meta<typeof MyButton> = {
  title: 'Components/MyButton',
  component: MyButton,
};

export default meta;
type Story = StoryObj<typeof MyButton>;

export const Primary: Story = {
  args: { label: 'Click Me' },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/LKQ4FujoCcBMLaU82k3KWa/Sample-File?node-id=0%3A1',
    },
  },
};
```

### Vue 3 Example

```ts
// MyButton.stories.ts
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import MyButton from './MyButton.vue';

const meta: Meta<typeof MyButton> = {
  title: 'Components/MyButton',
  component: MyButton,
};

export default meta;
type Story = StoryObj<typeof MyButton>;

export const Default: Story = {
  render: (args) => ({
    components: { MyButton },
    setup() { return { args }; },
    template: '<MyButton v-bind="args" />',
  }),
  args: { label: 'Vue Button' },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/LKQ4FujoCcBMLaU82k3KWa/Sample-File?node-id=101%3A2',
    },
  },
};
```

## Multiple Design Links

Link multiple Figma frames or other design tools to a single story:

```tsx
export const MultipleDesigns: Story = {
  parameters: {
    design: [
      {
        type: 'figma',
        name: 'Desktop',
        url: 'https://www.figma.com/file/.../Desktop?node-id=0%3A1',
      },
      {
        type: 'figma',
        name: 'Mobile',
        url: 'https://www.figma.com/file/.../Mobile?node-id=0%3A1',
      },
    ],
  },
};
```

## How It Works in the UI

Once configured, a new **"Design"** tab appears in Storybook's addon panel.

### Features

- **Live Sync** - Changes in Figma update in Storybook after refresh
- **Inspect Mode** - Zoom, measure distances, check hex codes without leaving Storybook
- **Side-by-Side Comparison** - Toggle between "Canvas" (code) and "Design" (Figma) tabs
- **Frame Isolation** - Only the specific frame is shown, not the entire Figma file

## Global Figma Links

Link a Figma design system library globally:

```typescript
// .storybook/preview.ts
const preview: Preview = {
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/.../Design-System',
    },
  },
};

export default preview;
```

Individual stories can override this with their own design links.

## Reverse Workflow: Storybook in Figma

Bring live components into Figma using the **Storybook Connect plugin**.

### Setup

1. **Publish Storybook** - Deploy to Chromatic, Vercel, or Netlify
2. **Install Plugin** - Search for "Storybook Connect" in Figma plugins
3. **Link URL** - Paste your published Storybook URL in the plugin

### Benefits for Designers

- **See Real Components** - View actual coded components including hover, focus, and loading states
- **Validation** - "Connected" status proves design has been implemented
- **Token Inspection** - Check actual CSS values (spacing, colors) from the code
- **Prototype with Real Code** - Use live components in Figma prototypes

### Benefits for Developers

- **Design Handoff** - Designers can verify implementation matches specs
- **Reduced Ping-Pong** - Fewer "is this pixel-perfect?" questions
- **Single Source of Truth** - Design and code stay in sync

## Other Design Tool Support

The addon supports more than just Figma:

```tsx
// Sketch
parameters: {
  design: {
    type: 'sketch',
    url: 'sketch://...',
  },
}

// Adobe XD
parameters: {
  design: {
    type: 'xd',
    url: 'https://xd.adobe.com/view/...',
  },
}

// Generic iframe (any URL)
parameters: {
  design: {
    type: 'iframe',
    url: 'https://example.com/design',
  },
}

// Image
parameters: {
  design: {
    type: 'image',
    url: 'https://example.com/mockup.png',
  },
}
```

## Best Practices

1. **Link specific frames, not entire files** - Use node-id URLs for precision
2. **Update links when designs change** - Keep Figma URLs current
3. **Use descriptive names for multiple designs** - "Desktop", "Mobile", "Dark Mode"
4. **Document design tokens** - Add comments explaining spacing, colors, typography
5. **Regular sync checks** - Schedule periodic reviews to ensure design-code alignment
6. **Publish Storybook for designer access** - Don't require local dev setup

## Workflow Example

1. **Designer creates component in Figma** - Includes all states (default, hover, disabled)
2. **Designer copies Figma URL** - Right-click frame > Copy link
3. **Developer adds URL to story** - Paste in `parameters.design.url`
4. **Developer implements component** - Reference Figma design in "Design" tab
5. **Designer reviews in Storybook** - Verify implementation in published Storybook
6. **Feedback loop** - Comment in Figma or Storybook directly

## Resources

- [Storybook Addon Designs](https://github.com/storybookjs/addon-designs)
- [Figma Developer Docs](https://www.figma.com/developers)
- [Storybook Connect Plugin](https://www.figma.com/community/plugin/1056265616080331589)
