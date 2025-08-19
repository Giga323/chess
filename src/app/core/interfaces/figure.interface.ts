import { FiguresType } from '../types/figures.type';

export interface Figure {
  position: number;
  type: FiguresType;
  team: string;
}
