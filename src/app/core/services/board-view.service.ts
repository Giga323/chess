import { Injectable, signal, WritableSignal } from '@angular/core';
import { Cell } from '@app/core/interfaces/cell.interface';
import { Figure } from '@app/core/interfaces/figure.interface';
import { Themes } from '@app/core/enums/theme.enum';
import { figuresPositions } from '../components/board/constants/figures-positions';
import { Teams } from '@app/core/enums/teams.enum';
import { FiguresType } from '@app/core/types/figures.type';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BoardViewService {
  public possibleMovesCells: WritableSignal<number[]> = signal<number[]>([]);
  public selectedCell: WritableSignal<number> = signal<number>(-1);

  private readonly _boardSize: number = 8;
  private _cells: Cell[][] = [];

  public initBoard(boardSize?: number) {
    this._initCells(boardSize || this._boardSize);
    this._initFigures();
  }

  public get cells(): Cell[][] {
    return this._cells;
  }

  public setPossibleMoves(moves: number[]) {
    this.possibleMovesCells.set([...moves]);
  }

  public setSelectedCell(position: number) {
    this.selectedCell.set(position);
  }

  private _initCells(boardSize: number) {
    for (let i = 0; i < boardSize; i++) {
      let row: Cell[] = [];
      for (let j = 0; j < boardSize; j++) {
        let cell: Cell = {
          backgroundTheme:
            (i + j) % 2 === 0 ? Themes.lightTheme : Themes.darkTheme,
          position: i * this._boardSize + j,
          figure: null,
        };
        row.push(cell);
      }
      this._cells.push(row);
    }
  }

  private _initFigures() {
    const keys: FiguresType[] = Object.keys(figuresPositions) as FiguresType[];

    keys.forEach((key) =>
      figuresPositions[key].forEach((position) => {
        const figure: Figure = {
          position: position,
          type: key,
          team: position < 16 ? Teams.lightTeam : Teams.darkTeam,
        };
        this._cells[Math.floor(position / this._boardSize)][
          position % this._boardSize
        ].figure = figure;
      })
    );
  }
}
