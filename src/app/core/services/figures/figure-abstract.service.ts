import { inject, Injectable } from '@angular/core';
import { BitBoardService } from '@app/core/services/bit-board.service';

@Injectable({
  providedIn: 'root',
})
export abstract class FigureAbstractService {
  protected _bitBoard: BitBoardService = inject(BitBoardService);

  public abstract logic(position: number, team: string): bigint[];

  protected abstract _calculateMoves(position: number, team: string): bigint[];

  protected _checkLeftBorder(position: number): boolean {
    return position % 8 === 0;
  }

  protected _checkRightBorder(position: number): boolean {
    return position % 8 === 7;
  }

  protected _checkTopBorder(position: number): boolean {
    return position >= 55;
  }

  protected _checkBottomBorder(position: number): boolean {
    return position <= 8;
  }
}
