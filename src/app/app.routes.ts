import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '',loadComponent: () => import('./pages/contacts').then((m) => m.ContactsPageComponent),},
  { path: '**', redirectTo: '' },
];
