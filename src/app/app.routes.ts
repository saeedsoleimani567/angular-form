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
  },
  {
    path: 'instructor',
    loadComponent: () => import('./pages/instructor/instructor'),
    providers: [],
  },
  {
    path: 'course',
    loadComponent: () => import('./pages/course/course'),
    providers: [],
  }
];
