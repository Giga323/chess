import { Injectable } from '@angular/core';
import { FigureAbstractService } from './figure-abstract.service';
import { Teams } from '@app/core/enums/teams.enum';
import { PawnMoveDirections } from '@app/core/enums/figures-directions/pawn-move-directions.enum';

@Injectable({
  providedIn: 'root',
})
export class PawnService extends FigureAbstractService {
  private readonly _forwardMovePosition: number = 8;
  private readonly _leftMovePosition: number = 9;
  private readonly _rightMovePosition: number = 7;

  public override logic(position: number, team: string): bigint[] {
    return this._calculateMoves(position, team);
  }

  protected override _calculateMoves(position: number, team: string): bigint[] {
    const whiteMovesPositions: number[] = [
      this._forwardMovePosition,
      this._leftMovePosition,
      this._rightMovePosition,
    ];

    const blackMovesPositions: number[] = [
      -this._forwardMovePosition,
      -this._leftMovePosition,
      -this._rightMovePosition,
    ];
    return team === Teams.lightTeam
      ? this._calculatesPawnMoves(position, whiteMovesPositions, team)
      : this._calculatesPawnMoves(position, blackMovesPositions, team);
  }

  private _calculatesPawnMoves(
    position: number,
    movesPositions: number[],
    team: string
  ): bigint[] {
    let possibleMoves: bigint[] = [];
    const [forwardMovePosition, leftMovePosition, rightMovePosition] =
      movesPositions;

    for (const possibleDirection in PawnMoveDirections) {
      switch (possibleDirection) {
        case PawnMoveDirections.Forward:
          const firstForwardCell: number = position + forwardMovePosition;
          const secondForwardCell: number =
            firstForwardCell + forwardMovePosition;

          possibleMoves = [
            ...this._calculateForwardMoves(
              position,
              firstForwardCell,
              secondForwardCell
            ),
            ...possibleMoves,
          ];

          break;

        case PawnMoveDirections.Left:
          if (!this._checkLeftBorder(position)) {
            let leftPossibleCell: number = position;

            leftPossibleCell =
              team === Teams.lightTeam
                ? leftPossibleCell + rightMovePosition
                : leftPossibleCell + leftMovePosition;

            const leftMove: bigint = this._calculateSideMove(
              position,
              leftPossibleCell
            );

            leftMove !== 0n ? possibleMoves.push(leftMove) : possibleMoves;
          }

          break;

        case PawnMoveDirections.Right:
          if (!this._checkRightBorder(position)) {
            let rightPossibleCell: number = position;

            rightPossibleCell =
              team === Teams.lightTeam
                ? rightPossibleCell + leftMovePosition
                : rightPossibleCell + rightMovePosition;

            const rightMove: bigint = this._calculateSideMove(
              position,
              rightPossibleCell
            );

            rightMove !== 0n ? possibleMoves.push(rightMove) : possibleMoves;
          }

          break;
      }
    }

    return possibleMoves;
  }

  private _calculateForwardMoves(
    position: number,
    firstForwardCell: number,
    secondForwardCell: number
  ) {
    let forwardMoves: bigint[] = [];

    const checkBorderFunction: Function =
      firstForwardCell > position
        ? this._checkTopBorder.bind(this)
        : this._checkBottomBorder.bind(this);

    if (!checkBorderFunction(position)) {
      !this._bitBoard.hasBit(firstForwardCell)
        ? forwardMoves.push(BigInt(firstForwardCell))
        : forwardMoves;

      forwardMoves.length &&
      this._checkFirstMove(position, secondForwardCell) &&
      !this._bitBoard.hasBit(secondForwardCell)
        ? forwardMoves.push(BigInt(secondForwardCell))
        : forwardMoves;
    }

    return forwardMoves;
  }

  private _calculateSideMove(position: number, sidePossibleCell: number) {
    let sideMove: bigint = 0n;

    const checkBorderFunction: Function =
      sidePossibleCell > position
        ? this._checkTopBorder.bind(this)
        : this._checkBottomBorder.bind(this);

    if (!checkBorderFunction(position)) {
      this._bitBoard.hasBit(sidePossibleCell)
        ? (sideMove = BigInt(sidePossibleCell))
        : sideMove;
    }

    return sideMove;
  }

  private _checkFirstMove(
    position: number,
    secondForwardCell: number
  ): boolean {
    const direction: string = position < secondForwardCell ? 'top' : 'bottom';
    if (direction === 'top') {
      return position < 16;
    } else {
      return position > 47;
    }
  }
}
