import type { Meta, StoryObj } from '@storybook/react';
import { ShootingGame } from '../features/shooting-game/ShootingGame/ShootingGame';

const meta: Meta<typeof ShootingGame> = {
  title: 'ShootingGame/ShootingGame',
  component: ShootingGame,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};