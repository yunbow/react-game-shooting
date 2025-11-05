import type { Meta, StoryObj } from '@storybook/react';
import { Enemy } from '../features/shooting-game/components/Enemy/Enemy';

const meta: Meta<typeof Enemy> = {
  title: 'ShootingGame/Enemy',
  component: Enemy,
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

export const TopCenter: Story = {
  args: {
    position: { x: 185, y: 50 },
  },
};