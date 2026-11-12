# Figma integration

There are two distinct integrations: embedding a Figma design in Storybook's addon panel, and connecting a published story to a Figma component. Both work with Vue stories.

## Embed Figma in Storybook

Install a compatible designs addon and register it in `main.ts`. At this review, the addon's compatibility table maps **addon-designs 11.x to Storybook 10.x**; its version is not aligned with core Storybook.

```sh
pnpm add -D @storybook/addon-designs@^11
```

```ts
// Add to the existing addons array in .storybook/main.ts:
// '@storybook/addon-designs'
```

Use a specific frame's copied URL in the story metadata:

```ts
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import MyButton from './MyButton.vue';

const meta = {
  component: MyButton,
  parameters: {
    design: {
      type: 'figma',
      // Replace with the real copied frame URL, including its node-id.
      url: 'https://www.figma.com/design/FILE_KEY/Design-System?node-id=1-2',
    },
  },
} satisfies Meta<typeof MyButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
```

Use `parameters.design` on individual stories for state-specific frames; use an array of entries with `name` for multiple designs. Figma permissions still govern access: embedding a private file does not make it public. Verify the frame works in the deployed Storybook for intended reviewers. Do not promise automatic design/code synchronization or full Figma inspect tooling merely because an embed renders.

## Storybook Connect in Figma

Storybook's documented Connect workflow requires **publishing to Chromatic**. Install the Figma Storybook Connect plugin, authenticate with Chromatic, select the Figma component/variant/instance, and connect a story URL from the desired published branch. Do not claim any arbitrary Vercel/Netlify Storybook URL supplies the same version index and access control.

Connecting a story helps review an implementation beside its design. It does not prove pixel equality, turn Vue code into native Figma prototype elements, or automatically repair diverging tokens. Use visual tests and explicit design review for those outcomes.

Sources: [design integrations and Connect prerequisites](https://storybook.js.org/docs/sharing/design-integrations), [designs addon compatibility and setup](https://github.com/storybookjs/addon-designs).
