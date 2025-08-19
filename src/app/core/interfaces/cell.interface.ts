import { Figure } from './figure.interface';

export interface Cell {
  position: number;
  backgroundTheme: string;
  figure: Figure | null;
}
