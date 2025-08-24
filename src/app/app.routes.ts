import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then(c => c.LoginComponent) },

  {
    path: '',
    canActivate: [AuthGuard],
    loadComponent: () => import('./layout/layout.component').then(c => c.LayoutComponent),
    children: [
      { path: 'home',        loadComponent: () => import('./features/users/list/users-list.component').then(c => c.UsersListComponent) },
      { path: 'users',       loadComponent: () => import('./features/users/list/users-list.component').then(c => c.UsersListComponent) },
      { path: 'user/new',    loadComponent: () => import('./features/users/form/users-form.component').then(c => c.UsersFormComponent) },
      { path: 'users/:id',   loadComponent: () => import('./features/users/form/users-form.component').then(c => c.UsersFormComponent) },      
      { path: 'user/report', loadComponent: () => import('./features/users/report/users-report.component').then(c => c.UsersListComponent) },
      { path: '', pathMatch: 'full', redirectTo: 'users' }
    ]
  },

  { path: '**', redirectTo: '' }
];
