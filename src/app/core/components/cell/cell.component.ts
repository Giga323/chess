import { NgClass, NgStyle } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  InputSignal,
  OnInit,
  Signal,
} from '@angular/core';
import { Themes } from '@app/core/enums/theme.enum';

@Component({
  selector: 'app-cell',
  standalone: true,
  imports: [NgStyle, NgClass],
  templateUrl: './cell.component.html',
  styleUrl: './cell.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CellComponent implements OnInit {
  public backgroundTheme: InputSignal<string> = input<string>(
    Themes.lightTheme
  );
  public isPossibleMove: InputSignal<boolean> = input<boolean>(false);
  public isOccupied: InputSignal<boolean> = input<boolean>(false);
  public isSelected: InputSignal<boolean> = input<boolean>(false);
  public cssClass: Signal<string[]> = computed(() => {
    if (this.isSelected()) {
      return [this._theme, 'selected'];
    } else {
      return [this._theme];
    }
  });
  private _theme: string = '';

  ngOnInit(): void {
    this._theme =
      this.backgroundTheme() === 'dark' ? 'dark-theme' : 'light-theme';
  }

  public get theme(): string {
    return this._theme;
  }

  public onClick() {}
}
