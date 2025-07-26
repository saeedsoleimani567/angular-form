import { Routes } from '@angular/router';


export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home'),
    providers: [],
  },

  {
    path: 'student',
    loadComponent: () => import('./pages/student/student'),
    providers: [],
  }
];
