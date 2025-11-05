import { Position } from './types';

export interface CollisionBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export const checkCollision = (
  pos1: Position,
  size1: { width: number; height: number },
  pos2: Position,
  size2: { width: number; height: number }
): boolean => {
  return (
    pos1.x < pos2.x + size2.width &&
    pos1.x + size1.width > pos2.x &&
    pos1.y < pos2.y + size2.height &&
    pos1.y + size1.height > pos2.y
  );
};

export const isOutOfBounds = (position: Position, gameWidth: number, gameHeight: number): boolean => {
  return position.x < -50 || position.x > gameWidth + 50 || position.y < -50 || position.y > gameHeight + 50;
};