import { Enemy, Bullet, Position } from './types';
import { gameConfig } from '../../Config';

export const generateEnemyId = (): string => {
  return `enemy_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const generateBulletId = (): string => {
  return `bullet_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const shouldSpawnEnemy = (): boolean => {
  return Math.random() < gameConfig.enemySpawnRate;
};

export const createRandomEnemy = (): Enemy => {
  return {
    id: generateEnemyId(),
    position: {
      x: Math.random() * (gameConfig.gameWidth - 30),
      y: 0
    },
    lastShoot: Date.now()
  };
};

export const shouldEnemyShoot = (enemy: Enemy): boolean => {
  const timeSinceLastShot = Date.now() - enemy.lastShoot;
  return timeSinceLastShot > 1000 && Math.random() < gameConfig.enemyShootRate;
};

export const createEnemyBullet = (enemyPosition: Position): Bullet => {
  return {
    id: generateBulletId(),
    position: {
      x: enemyPosition.x + 13,
      y: enemyPosition.y + 30
    }
  };
};

export const createPlayerBullet = (playerPosition: Position): Bullet => {
  return {
    id: generateBulletId(),
    position: {
      x: playerPosition.x + 18,
      y: playerPosition.y
    }
  };
};