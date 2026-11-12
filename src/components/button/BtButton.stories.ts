import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from 'storybook/test';
import BtButton from './BtButton.vue';

type ButtonStoryArgs = { label: string; onClick?: () => void };

const meta = {
  title: 'Components/BtButton',
  // Storybook's host types expect a VDOM component; Vue interop handles this boundary.
  component: BtButton as unknown as Meta<ButtonStoryArgs>['component'],
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Button label text',
    },
  },
  parameters: {
    docs: {
      canvas: {
        sourceState: 'shown',
      },
    },
  },
} satisfies Meta<ButtonStoryArgs>;

export default meta;
type Story = StoryObj<ButtonStoryArgs>;

export const Default: Story = {
  args: {
    label: 'Click Me',
  },
};

export const Click: Story = {
  args: { label: 'Save', onClick: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};
