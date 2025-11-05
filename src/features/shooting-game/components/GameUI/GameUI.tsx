import React from 'react';
import { gameText } from '../../../../Config';
import styles from './GameUI.module.css';

interface GameUIProps {
  score: number;
  lives: number;
}

export const GameUI: React.FC<GameUIProps> = ({ score, lives }) => {
  return (
    <div className={styles.ui}>
      <div className={styles.uiItem}>{gameText.score}: {score}</div>
      <div className={styles.uiItem}>{gameText.lives}: {lives}</div>
    </div>
  );
};