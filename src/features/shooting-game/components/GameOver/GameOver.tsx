import React from 'react';
import { gameText } from '../../../../Config';
import styles from './GameOver.module.css';

interface GameOverProps {
  isVisible: boolean;
  finalScore: number;
  onRestart: () => void;
}

export const GameOver: React.FC<GameOverProps> = ({ isVisible, finalScore, onRestart }) => {
  if (!isVisible) return null;

  return (
    <div className={styles.gameOver}>
      <div>{gameText.gameOver}</div>
      <div>{gameText.finalScore}: {finalScore}</div>
      <button className={styles.startButton} onClick={onRestart}>
        {gameText.restart}
      </button>
    </div>
  );
};