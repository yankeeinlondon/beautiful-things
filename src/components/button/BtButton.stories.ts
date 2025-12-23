import type { Meta, StoryObj } from '@storybook/vue3-vite';
import BtButton from './BtButton.vue';

const meta = {
  title: 'Components/BtButton',
  component: BtButton as any,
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
} satisfies Meta<typeof BtButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Click Me',
  },
};
