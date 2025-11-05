export interface Position {
  x: number;
  y: number;
}

export interface Bullet {
  id: string;
  position: Position;
  element?: HTMLElement;
}

export interface Enemy {
  id: string;
  position: Position;
  lastShoot: number;
  element?: HTMLElement;
}

export interface GameState {
  score: number;
  lives: number;
  isRunning: boolean;
  playerPosition: Position;
  bullets: Bullet[];
  enemies: Enemy[];
  enemyBullets: Bullet[];
  keys: Record<string, boolean>;
}

export interface GameConfig {
  gameWidth: number;
  gameHeight: number;
  playerSpeed: number;
  bulletSpeed: number;
  enemySpeed: number;
  enemyBulletSpeed: number;
  enemySpawnRate: number;
  enemyShootRate: number;
  initialLives: number;
  pointsPerEnemy: number;
}