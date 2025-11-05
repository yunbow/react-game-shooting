import React from 'react';
import { Position } from '../../types';
import styles from './Bullet.module.css';

interface BulletProps {
  position: Position;
  isEnemyBullet?: boolean;
}

export const Bullet: React.FC<BulletProps> = ({ position, isEnemyBullet = false }) => {
  return (
    <div
      className={isEnemyBullet ? styles.enemyBullet : styles.bullet}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    />
  );
};