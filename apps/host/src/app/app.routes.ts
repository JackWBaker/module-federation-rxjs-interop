import { NxWelcome } from './nx-welcome';
import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: 'two',
    loadChildren: () => import('two/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path: 'one',
    loadChildren: () => import('one/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path: '',
    component: NxWelcome,
  },
];
