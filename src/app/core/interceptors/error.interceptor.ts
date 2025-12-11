import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { NotificationService } from '../services/notification.service';
import { AuthService } from '../services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const notificationService = inject(NotificationService);
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError((error) => {
      console.log('Error interceptor caught:', error); // Debug log

      // Handle different HTTP error codes
      switch (error.status) {
        case 401:
          // Unauthorized - token expired or invalid
          if (!req.url.includes('/auth/login')) {
            notificationService.error('Your session has expired. Please login again.', 'Session Expired');
            authService.logout();
          } else {
            // Login failed - don't show notification here, let component handle it
            console.log('Login failed with 401');
          }
          break;

        case 403:
          // Forbidden - no permission
          notificationService.error('You do not have permission to perform this action.', 'Access Denied');
          break;

        case 404:
          // Not Found
          if (!req.url.includes('/auth/')) {
            notificationService.error('The requested resource was not found.', 'Not Found');
          }
          break;

        case 500:
          // Internal Server Error
          notificationService.error('An internal server error occurred. Please try again later.', 'Server Error');
          break;

        case 0:
          // Network error
          notificationService.error('Unable to connect to the server. Please check your internet connection.', 'Connection Error');
          break;

        default:
          // Other errors - only show if not login
          if (!req.url.includes('/auth/login')) {
            const errorMessage = error.error?.detail || error.error?.message || 'An unexpected error occurred';
            notificationService.error(errorMessage, 'Error');
          }
          break;
      }

      return throwError(() => error);
    })
  );
};