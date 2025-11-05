import type { Meta, StoryObj } from '@storybook/react';
import { GameUI } from '../features/shooting-game/components/GameUI/GameUI';

const meta: Meta<typeof GameUI> = {
  title: 'ShootingGame/GameUI',
  component: GameUI,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    score: {
      control: {
        type: 'number',
      },
    },
    lives: {
      control: {
        type: 'number',
        min: 0,
        max: 10,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    score: 0,
    lives: 3,
  },
};

export const HighScore: Story = {
  args: {
    score: 15000,
    lives: 2,
  },
};

export const LastLife: Story = {
  args: {
    score: 5000,
    lives: 1,
  },
};