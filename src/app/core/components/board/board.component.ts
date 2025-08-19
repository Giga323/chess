import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnDestroy,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { BoardViewService } from '../../services/board-view.service';
import { CellComponent } from '../cell/cell.component';
import { Cell } from '../../interfaces/cell.interface';
import { BitBoardService } from '../../services/bit-board.service';
import { Subject } from 'rxjs';
import { NgFor } from '@angular/common';
import { FigureComponent } from '@app/core/components/figure/figure.component';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [CellComponent, FigureComponent, NgFor],
  templateUrl: './board.component.html',
  styleUrl: './board.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BoardComponent implements OnInit, OnDestroy {
  public cells: Cell[][] = [];
  public possibleMovesCells: WritableSignal<number[]> = signal<number[]>([]);
  public selectedCell: WritableSignal<number> = signal<number>(-1);

  private _boardView: BoardViewService = inject(BoardViewService);
  private _bitBoard: BitBoardService = inject(BitBoardService);
  private _componentDestroyed$: Subject<boolean> = new Subject();

  public ngOnInit(): void {
    this._bitBoard.initBoard();
    this._boardView.initBoard();
    this.cells = this._boardView.cells;

    this.possibleMovesCells = this._initPossibleMovesCells();
    this.selectedCell = this._initChosenCell();
  }

  public ngOnDestroy(): void {
    this._componentDestroyed$.complete();
  }

  private _initPossibleMovesCells(): WritableSignal<number[]> {
    return this._boardView.possibleMovesCells;
  }

  private _initChosenCell(): WritableSignal<number> {
    return this._boardView.selectedCell;
  }
}
