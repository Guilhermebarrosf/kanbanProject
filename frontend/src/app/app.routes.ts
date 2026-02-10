// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'kanban' },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'kanban',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/kanban/kanban').then(m => m.KanbanComponent)
  },
  { path: '**', redirectTo: 'kanban' }
];
