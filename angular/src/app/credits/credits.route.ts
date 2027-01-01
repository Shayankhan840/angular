import { Routes } from '@angular/router';
import { Credits } from './credits';

export const creditsRoutes: Routes = [
  {
    path: '',
    component: Credits,
  },
  {
    path: 'payment/:planId',
    loadComponent: () => import('./payment/payment').then((m) => m.Payment),
  },
];
