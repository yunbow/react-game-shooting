import type { Meta, StoryObj } from '@storybook/react';
import { Bullet } from '../features/shooting-game/components/Bullet/Bullet';

const meta: Meta<typeof Bullet> = {
  title: 'ShootingGame/Bullet',
  component: Bullet,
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
    isEnemyBullet: {
      control: {
        type: 'boolean',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const PlayerBullet: Story = {
  args: {
    position: { x: 0, y: 0 },
    isEnemyBullet: false,
  },
};

export const EnemyBullet: Story = {
  args: {
    position: { x: 0, y: 0 },
    isEnemyBullet: true,
  },
};