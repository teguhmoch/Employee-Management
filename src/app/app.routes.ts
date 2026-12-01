import { Routes } from '@angular/router';
import { authRequired, guestsOnly } from './features/auth/auth.guard';
import { DashboardComponent } from './layout/dashboard/dashboard.component';

export const routes: Routes = [
  {
    path: 'login',
    title: 'Login | Employee Management',
    canActivate: [guestsOnly],
    loadComponent: () => import('./features/auth/login-page/login-page.component')
      .then(m => m.LoginPageComponent),
  },
  {
    path: '',
    component: DashboardComponent,
    canActivate: [authRequired],
    children: [
      //AUTO REDIRECT TO EMPLOYEEE
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'employee'
      },
      {
        path: 'employee',
        loadChildren: () => import('./features/employee/employee.module').then((m) => m.EmployeeModule)
      }
    ]
  }
];
