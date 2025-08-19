import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GameModule } from './features/game/game.module';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, GameModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'chess';
}
