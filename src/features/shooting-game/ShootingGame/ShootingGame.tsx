import React, { useCallback, useRef } from 'react';
import { Player } from '../components/Player/Player';
import { Enemy } from '../components/Enemy/Enemy';
import { Bullet } from '../components/Bullet/Bullet';
import { GameUI } from '../components/GameUI/GameUI';
import { GameOver } from '../components/GameOver/GameOver';
import { StartScreen } from '../components/StartScreen/StartScreen';
import { useGameState } from '../useGameState';
import { useKeyboard } from '../useKeyboard';
import { useGameLoop } from '../useGameLoop';
import { checkCollision } from '../collision';
import { shouldSpawnEnemy, createRandomEnemy, shouldEnemyShoot, createEnemyBullet, createPlayerBullet } from '../gameLogic';
import { gameConfig } from '../../../Config';
import styles from './ShootingGame.module.css';

export const ShootingGame: React.FC = () => {
  const {
    gameState,
    updatePlayerPosition,
    addBullet,
    updateBullets,
    addEnemy,
    updateEnemies,
    addEnemyBullet,
    updateEnemyBullets,
    incrementScore,
    decrementLives,
    setGameRunning,
    resetGame,
    removeBullet,
    removeEnemy,
  } = useGameState();

  const keys = useKeyboard();
  const lastBulletTime = useRef(0);
  const instructionsShown = useRef(false);

  const handlePlayerMovement = useCallback(() => {
    if (!gameState.isRunning) return;

    let newX = gameState.playerPosition.x;
    let newY = gameState.playerPosition.y;

    if (keys.ArrowLeft && newX > 0) {
      newX -= gameConfig.playerSpeed;
    }
    if (keys.ArrowRight && newX < gameConfig.gameWidth - 40) {
      newX += gameConfig.playerSpeed;
    }
    if (keys.ArrowUp && newY > 0) {
      newY -= gameConfig.playerSpeed;
    }
    if (keys.ArrowDown && newY < gameConfig.gameHeight - 40) {
      newY += gameConfig.playerSpeed;
    }

    if (newX !== gameState.playerPosition.x || newY !== gameState.playerPosition.y) {
      updatePlayerPosition({ x: newX, y: newY });
    }
  }, [keys, gameState.isRunning, gameState.playerPosition, updatePlayerPosition]);

  const handlePlayerShooting = useCallback(() => {
    if (!gameState.isRunning) return;

    if (keys[' '] && Date.now() - lastBulletTime.current > 200) {
      const bullet = createPlayerBullet(gameState.playerPosition);
      addBullet(bullet);
      lastBulletTime.current = Date.now();
    }
  }, [keys, gameState.isRunning, gameState.playerPosition, addBullet]);

  const handleEnemySpawning = useCallback(() => {
    if (!gameState.isRunning) return;

    if (shouldSpawnEnemy()) {
      const enemy = createRandomEnemy();
      addEnemy(enemy);
    }
  }, [gameState.isRunning, addEnemy]);

  const handleEnemyShooting = useCallback(() => {
    if (!gameState.isRunning) return;

    gameState.enemies.forEach((enemy) => {
      if (shouldEnemyShoot(enemy)) {
        const bullet = createEnemyBullet(enemy.position);
        addEnemyBullet(bullet);
        enemy.lastShoot = Date.now();
      }
    });
  }, [gameState.isRunning, gameState.enemies, addEnemyBullet]);

  const handleCollisions = useCallback(() => {
    if (!gameState.isRunning) return;

    // Player bullets vs enemies
    gameState.bullets.forEach((bullet) => {
      gameState.enemies.forEach((enemy) => {
        if (checkCollision(
          bullet.position,
          { width: 4, height: 12 },
          enemy.position,
          { width: 30, height: 30 }
        )) {
          removeBullet(bullet.id);
          removeEnemy(enemy.id);
          incrementScore();
        }
      });
    });

    // Player vs enemies
    gameState.enemies.forEach((enemy) => {
      if (checkCollision(
        gameState.playerPosition,
        { width: 40, height: 40 },
        enemy.position,
        { width: 30, height: 30 }
      )) {
        removeEnemy(enemy.id);
        decrementLives();
      }
    });

    // Player vs enemy bullets
    gameState.enemyBullets.forEach((bullet) => {
      if (checkCollision(
        gameState.playerPosition,
        { width: 40, height: 40 },
        bullet.position,
        { width: 4, height: 8 }
      )) {
        removeBullet(bullet.id);
        decrementLives();
      }
    });
  }, [gameState, removeBullet, removeEnemy, incrementScore, decrementLives]);

  const gameLoopCallback = useCallback(() => {
    handlePlayerMovement();
    handlePlayerShooting();
    handleEnemySpawning();
    handleEnemyShooting();
    updateBullets();
    updateEnemies();
    updateEnemyBullets();
    handleCollisions();

    if (gameState.lives <= 0) {
      setGameRunning(false);
    }
  }, [
    handlePlayerMovement,
    handlePlayerShooting,
    handleEnemySpawning,
    handleEnemyShooting,
    updateBullets,
    updateEnemies,
    updateEnemyBullets,
    handleCollisions,
    gameState.lives,
    setGameRunning,
  ]);

  useGameLoop(gameLoopCallback, gameState.isRunning);

  const handleStart = useCallback(() => {
    instructionsShown.current = true;
    resetGame();
  }, [resetGame]);


  return (
    <div className={styles.wrapper}>
      <div className={styles.gameContainer}>
        <GameUI score={gameState.score} lives={gameState.lives} />

        <StartScreen
          isVisible={!gameState.isRunning && !instructionsShown.current}
          onStart={handleStart}
        />

        <GameOver
          isVisible={!gameState.isRunning && gameState.lives <= 0}
          finalScore={gameState.score}
          onRestart={handleStart}
        />

        <Player position={gameState.playerPosition} />

        {gameState.bullets.map((bullet) => (
          <Bullet key={bullet.id} position={bullet.position} />
        ))}

        {gameState.enemies.map((enemy) => (
          <Enemy key={enemy.id} position={enemy.position} />
        ))}

        {gameState.enemyBullets.map((bullet) => (
          <Bullet key={bullet.id} position={bullet.position} isEnemyBullet />
        ))}
      </div>
    </div>
  );
};