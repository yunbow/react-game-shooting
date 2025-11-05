import React from 'react';
import { Position } from '../../types';
import styles from './Enemy.module.css';

interface EnemyProps {
  position: Position;
}

export const Enemy: React.FC<EnemyProps> = ({ position }) => {
  return (
    <div
      className={styles.enemy}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    />
  );
};