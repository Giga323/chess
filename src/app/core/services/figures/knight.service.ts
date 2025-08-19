import { Injectable } from '@angular/core';
import { FigureAbstractService } from './figure-abstract.service';

@Injectable({
  providedIn: 'root',
})
export class KnightService extends FigureAbstractService {
  public logic(position: number, team: string): bigint[] {
    return this._calculateMoves(position, team);
  }

  protected _calculateMoves(position: number, team: string): bigint[] {
    const possibleMoves: number[] = [];

    // for (let i = 0; i < this._movesLength; i++) {}
    return [];
  }
}
