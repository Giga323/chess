import { NgModule } from '@angular/core';
import { GameComponent } from './game.component';
import { GameRoutingModule } from './game-routing.module';
import { BoardComponent } from '../../core/components/board/board.component';

@NgModule({
  declarations: [GameComponent],
  imports: [GameRoutingModule, BoardComponent],
})
export class GameModule {}
