import { Figures } from '../enums/figures.enum';

export type FiguresType = (typeof Figures)[keyof typeof Figures];
