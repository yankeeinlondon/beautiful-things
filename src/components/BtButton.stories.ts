import type { Meta, StoryObj } from '@storybook/vue3';
import BtButton from './BtButton.vue';

const meta: Meta<typeof BtButton> = {
  title: 'Components/BtButton',
  component: BtButton,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof BtButton>;

export const Default: Story = {
  args: {
    label: 'Click Me',
  },
};
