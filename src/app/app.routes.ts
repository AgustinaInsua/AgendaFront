import { Routes } from '@angular/router';

export const routes: Routes = [
 {
    path: '',
    loadComponent: () => import('./components/dashboard/dashboard.component'),
    children: [
      {
        path: 'persons',
        loadComponent: () => import('./components/person/person/person.component'),
      },
      {
        path: 'companies',
        loadComponent: () => import('./components/company/company/company.component'),
      },
      {
        path: '**',
        redirectTo: 'companies'
      },
    ]
  },
  {
    path: '**',
    redirectTo: 'companies'
  }
];
