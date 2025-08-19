import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./features/game/game.module').then((m) => m.GameModule),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
