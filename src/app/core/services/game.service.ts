import { inject, Injectable } from '@angular/core';
import { BoardViewService } from '../components/board';
import { Figure } from '../interfaces/figure.interface';
import { FiguresType } from '@app/core/types/figures.type';
import { BitBoardService } from './bit-board.service';
import { PawnService } from './figures/pawn.service';
import { KnightService } from './figures/knight.service';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  public selectedFigure: Figure | null = null;
  private _board: BoardViewService = inject(BoardViewService);
  private _bitBoard: BitBoardService = inject(BitBoardService);
  private _pawn: PawnService = inject(PawnService);
  private _knight: KnightService = inject(KnightService);
  private readonly _figuresLogic: Record<
    FiguresType,
    (position: number, team: string) => bigint[]
  > = {
    pawn: (pos, t) => this._pawnLogic(pos, t),
    rook: (pos, t) => this._rookLogic(pos, t),
    knight: (pos, t) => this._knightLogic(pos, t),
    bishop: (pos, t) => this._bishopLogic(pos, t),
    queen: (pos, t) => this._queenLogic(pos, t),
    king: (pos, t) => this._kingLogic(pos, t),
  };
  private _checkFlag: number = 0;

  public selectFigure(figure: Figure) {
    if (this.selectedFigure?.position !== figure.position) {
      this.selectedFigure = figure;
      const moves: bigint[] = this._figuresLogic[figure.type](
        figure.position,
        figure.team
      );
      this._board.setPossibleMoves(moves.map((move) => Number(move)));
      this._board.setSelectedCell(figure.position);
    } else {
      this.selectedFigure = null;
      this._board.setPossibleMoves([]);
      this._board.setSelectedCell(-1);
    }
  }

  private _pawnLogic(position: number, team: string): bigint[] {
    return this._pawn.logic(position, team);
  }

  private _rookLogic(position: number, team: string): bigint[] {
    return [];
  }

  private _knightLogic(position: number, team: string): bigint[] {
    return this._knight.logic(position, team);
  }

  private _bishopLogic(position: number, team: string): bigint[] {
    return [];
  }

  private _queenLogic(position: number, team: string): bigint[] {
    return [];
  }

  private _kingLogic(position: number, team: string): bigint[] {
    return [];
  }
}
