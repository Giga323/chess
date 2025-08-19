import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  InputSignal,
  OnInit,
} from '@angular/core';
import { BoardViewService } from '@app/core/components/board';
import { GameService } from '@app/core/services/game.service';
import { Figures } from '@app/core/enums/figures.enum';
import { Teams } from '@app/core/enums/teams.enum';
import { Figure } from '@app/core/interfaces/figure.interface';
import { ImageSrcResolverService } from '@app/shared/services/image-src-resolver/image-src-resolver.service';

@Component({
  selector: 'app-figure',
  standalone: true,
  imports: [],
  templateUrl: './figure.component.html',
  styleUrl: './figure.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FigureComponent implements OnInit {
  public figure: InputSignal<Figure> = input<Figure>({
    position: 0,
    type: Figures.Pawn,
    team: Teams.lightTeam,
  });
  public src: string = '';

  private _game: GameService = inject(GameService);
  private _imageSrcResolver: ImageSrcResolverService = inject(
    ImageSrcResolverService
  );

  public ngOnInit(): void {
    this.src = this._imageSrcResolver.resolveFiguresSrc(
      this.figure().type,
      this.figure().team
    );
  }

  public onClick() {
    this._game.selectFigure(this.figure());
  }
}
