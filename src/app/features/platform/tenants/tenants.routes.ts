import { Routes } from '@angular/router';
import { permissionGuard } from '@core/guards/permission.guard';
import { PERMISSIONS } from '@core/constants/permissions';

export const tenantsRoutes: Routes = [
  {
    path: '',
    loadComponent: () => 
      import('./components/tenant-list/tenant-list.component').then(m => m.TenantListComponent),
    canActivate: [permissionGuard],
    data: {
      permissions: [PERMISSIONS.PLATFORM.TENANT_VIEW]
    },
    title: 'Tenants - Ubuntu-Edu'
  },
  {
    path: 'create',
    loadComponent: () => 
      import('./components/tenant-form/tenant-form.component').then(m => m.TenantFormComponent),
    canActivate: [permissionGuard],
    data: {
      permissions: [PERMISSIONS.PLATFORM.TENANT_CREATE]
    },
    title: 'Create Tenant - Ubuntu-Edu'
  },
  {
    path: ':id',
    loadComponent: () => 
      import('./components/tenant-detail/tenant-detail.component').then(m => m.TenantDetailComponent),
    canActivate: [permissionGuard],
    data: {
      permissions: [PERMISSIONS.PLATFORM.TENANT_VIEW]
    },
    title: 'Tenant Details - Ubuntu-Edu'
  },
  {
    path: ':id/edit',
    loadComponent: () => 
      import('./components/tenant-form/tenant-form.component').then(m => m.TenantFormComponent),
    canActivate: [permissionGuard],
    data: {
      permissions: [PERMISSIONS.PLATFORM.TENANT_UPDATE]
    },
    title: 'Edit Tenant - Ubuntu-Edu'
  }
];