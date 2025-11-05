import { useState, useCallback } from 'react';
import { GameState, Position, Enemy, Bullet } from './types';
import { gameConfig } from '../../Config';

const initialGameState: GameState = {
  score: 0,
  lives: gameConfig.initialLives,
  isRunning: false,
  playerPosition: { x: 180, y: 550 },
  bullets: [],
  enemies: [],
  enemyBullets: [],
  keys: {},
};

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(initialGameState);

  const updatePlayerPosition = useCallback((position: Position) => {
    setGameState(prev => ({ ...prev, playerPosition: position }));
  }, []);

  const addBullet = useCallback((bullet: Bullet) => {
    setGameState(prev => ({
      ...prev,
      bullets: [...prev.bullets, bullet]
    }));
  }, []);

  const removeBullet = useCallback((bulletId: string) => {
    setGameState(prev => ({
      ...prev,
      bullets: prev.bullets.filter(b => b.id !== bulletId)
    }));
  }, []);

  const updateBullets = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      bullets: prev.bullets.map(bullet => ({
        ...bullet,
        position: { ...bullet.position, y: bullet.position.y - gameConfig.bulletSpeed }
      })).filter(bullet => bullet.position.y > -10)
    }));
  }, []);

  const addEnemy = useCallback((enemy: Enemy) => {
    setGameState(prev => ({
      ...prev,
      enemies: [...prev.enemies, enemy]
    }));
  }, []);

  const removeEnemy = useCallback((enemyId: string) => {
    setGameState(prev => ({
      ...prev,
      enemies: prev.enemies.filter(e => e.id !== enemyId)
    }));
  }, []);

  const updateEnemies = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      enemies: prev.enemies.map(enemy => ({
        ...enemy,
        position: { ...enemy.position, y: enemy.position.y + gameConfig.enemySpeed }
      })).filter(enemy => enemy.position.y < gameConfig.gameHeight)
    }));
  }, []);

  const addEnemyBullet = useCallback((bullet: Bullet) => {
    setGameState(prev => ({
      ...prev,
      enemyBullets: [...prev.enemyBullets, bullet]
    }));
  }, []);

  const updateEnemyBullets = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      enemyBullets: prev.enemyBullets.map(bullet => ({
        ...bullet,
        position: { ...bullet.position, y: bullet.position.y + gameConfig.enemyBulletSpeed }
      })).filter(bullet => bullet.position.y < gameConfig.gameHeight)
    }));
  }, []);

  const incrementScore = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      score: prev.score + gameConfig.pointsPerEnemy
    }));
  }, []);

  const decrementLives = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      lives: prev.lives - 1
    }));
  }, []);

  const setGameRunning = useCallback((isRunning: boolean) => {
    setGameState(prev => ({ ...prev, isRunning }));
  }, []);

  const resetGame = useCallback(() => {
    setGameState({ ...initialGameState, isRunning: true });
  }, []);

  return {
    gameState,
    updatePlayerPosition,
    addBullet,
    removeBullet,
    updateBullets,
    addEnemy,
    removeEnemy,
    updateEnemies,
    addEnemyBullet,
    updateEnemyBullets,
    incrementScore,
    decrementLives,
    setGameRunning,
    resetGame,
  };
};