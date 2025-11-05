import type { Meta, StoryObj } from '@storybook/react';
import { GameOver } from '../features/shooting-game/components/GameOver/GameOver';

const meta: Meta<typeof GameOver> = {
  title: 'ShootingGame/GameOver',
  component: GameOver,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    isVisible: {
      control: {
        type: 'boolean',
      },
    },
    finalScore: {
      control: {
        type: 'number',
      },
    },
    onRestart: {
      action: 'restart clicked',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Visible: Story = {
  args: {
    isVisible: true,
    finalScore: 2500,
    onRestart: () => console.log('Game restarted'),
  },
};

export const Hidden: Story = {
  args: {
    isVisible: false,
    finalScore: 0,
    onRestart: () => console.log('Game restarted'),
  },
};