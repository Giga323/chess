import { FiguresType } from '@app/core/types/figures.type';

export const figuresPositions: Record<FiguresType, number[]> = {
  pawn: [
    8, 9, 10, 11, 12, 13, 14, 15, 48, 49, 50, 51, 52, 53, 54, 55, 16, 17, 18,
    19, 20, 21, 22, 23,
  ],
  rook: [0, 7, 56, 63],
  knight: [1, 6, 57, 62],
  bishop: [2, 5, 58, 61],
  queen: [3, 59],
  king: [4, 60],
};
