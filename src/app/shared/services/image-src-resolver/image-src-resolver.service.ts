import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ImageSrcResolverService {
  private readonly _figuresSrc: string = 'assets/icons/figures';

  public resolveFiguresSrc(figure: string, theme: string) {
    return this._figuresSrc + `/${theme}` + `/${figure}.svg`;
  }
}
