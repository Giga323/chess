import { Injectable } from '@angular/core';
import { figuresPositions } from '../components/board/constants/figures-positions';
import { FiguresType } from '@app/core/types/figures.type';

@Injectable({
  providedIn: 'root',
})
export class BitBoardService {
  private readonly _length: bigint = 64n;
  private _value: bigint = 0n;

  get value(): bigint {
    return this._value;
  }

  public initBoard(): void {
    const keys: FiguresType[] = Object.keys(figuresPositions) as FiguresType[];

    keys.forEach((key) =>
      figuresPositions[key].forEach((position) => {
        this.setBit(position);
      })
    );
  }

  public toBinaryString(): string {
    return this._value.toString(2).padStart(64, '0');
  }

  public setBit(position: number): void {
    this._value |= 1n << BigInt(position);
    this._fillBits();
  }

  public hasBit(position: number): boolean {
    return (this.value & (1n << BigInt(position))) !== 0n;
  }
  public updateBoard(bitBoard: bigint) {
    this._value = bitBoard;
  }

  private _fillBits() {
    this._value &= (1n << this._length) - 1n;
  }
}
