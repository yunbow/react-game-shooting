import React from 'react';
import { gameText } from '../../../../Config';
import styles from './StartScreen.module.css';

interface StartScreenProps {
  isVisible: boolean;
  onStart: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ isVisible, onStart }) => {
  if (!isVisible) return null;

  return (
    <div className={styles.startScreen}>
      <div className={styles.title}>シューティングゲーム</div>
      <button className={styles.startButton} onClick={onStart}>
        {gameText.start}
      </button>
    </div>
  );
};
