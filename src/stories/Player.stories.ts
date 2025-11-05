import type { Meta, StoryObj } from '@storybook/react';
import { Player } from '../features/shooting-game/components/Player/Player';

const meta: Meta<typeof Player> = {
  title: 'ShootingGame/Player',
  component: Player,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    position: {
      control: {
        type: 'object',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    position: { x: 0, y: 0 },
  },
};

export const Centered: Story = {
  args: {
    position: { x: 180, y: 300 },
  },
};