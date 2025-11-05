import { GameConfig } from './features/shooting-game/types';

export const gameConfig: GameConfig = {
  gameWidth: 400,
  gameHeight: 600,
  playerSpeed: 5,
  bulletSpeed: 8,
  enemySpeed: 2,
  enemyBulletSpeed: 5,
  enemySpawnRate: 0.02,
  enemyShootRate: 0.05,
  initialLives: 3,
  pointsPerEnemy: 100,
};

export const gameText = {
  score: 'スコア',
  lives: 'ライフ',
  gameOver: 'ゲームオーバー',
  finalScore: '最終スコア',
  restart: '再スタート',
  start: 'ゲーム開始',
  instructions: '操作方法:\n矢印キー: 移動\nスペースキー: 弾を発射\n\n敵を倒してスコアを稼ごう!',
};