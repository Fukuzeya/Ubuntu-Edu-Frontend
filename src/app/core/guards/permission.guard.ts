import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { PermissionService } from '../services/permission.service';
import { NotificationService } from '../services/notification.service';

export const permissionGuard: CanActivateFn = (route, state) => {
  const permissionService = inject(PermissionService);
  const router = inject(Router);
  const notificationService = inject(NotificationService);
  return true;
  const requiredPermissions = route.data['permissions'] as string[];
  const requireAll = route.data['requireAll'] !== false; // Default to true

  if (!requiredPermissions || requiredPermissions.length === 0) {
    return true;
  }

  const hasPermission = requireAll 
    ? permissionService.hasAllPermissions(requiredPermissions)
    : permissionService.hasAnyPermission(requiredPermissions);

  if (hasPermission) {
    return true;
  }

  // Show error notification
  notificationService.error(
    'You do not have permission to access this page',
    'Access Denied'
  );

  // Redirect to dashboard or unauthorized page
  router.navigate(['/dashboard']);
  
  return false;
};