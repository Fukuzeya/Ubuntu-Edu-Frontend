import { Routes } from '@angular/router';
import { authGuard } from '@core/guards/auth.guard';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';

export const routes: Routes = [
  // Auth Routes (Public)
  {
    path: 'auth',
    component: AuthLayoutComponent,
    loadChildren: () => import('./features/auth/auth.routes').then(m => m.authRoutes)
  },

  // Main App Routes (Protected)
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      // Dashboard
      {
        path: 'dashboard',
        loadComponent: () => 
          import('./features/dashboard/components/dashboard-home/dashboard-home.component')
            .then(m => m.DashboardHomeComponent),
        title: 'Dashboard - Ubuntu-Edu'
      },

      // Platform Management
      {
        path: 'platform/tenants',
        loadChildren: () => 
          import('./features/platform/tenants/tenants.routes').then(m => m.tenantsRoutes)
      },

      // Default redirect
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }
    ]
  },

  // Catch all - redirect to dashboard
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];