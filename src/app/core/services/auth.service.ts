import { Injectable, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, BehaviorSubject, of, throwError } from 'rxjs';
import { tap, catchError, map } from 'rxjs/operators';
import { ApiService } from './api.service';
import { StorageService } from './storage.service';
import { environment } from '@environments/environment';

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  user_id: number;
  username: string;
  email: string;
  tenant_id: number;
  roles: string[];
  permissions: string[];
}

export interface CurrentUser {
  user_id: number;
  username: string;
  email: string;
  tenant_id: number;
  user_type: string;
  roles: string[];
  permissions: string[];
  is_platform_admin: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private api = inject(ApiService);
  private storage = inject(StorageService);
  private router = inject(Router);

  // Signals for reactive state management
  private currentUserSignal = signal<CurrentUser | null>(null);
  private isAuthenticatedSignal = signal<boolean>(false);

  // Computed signals
  currentUser = this.currentUserSignal.asReadonly();
  isAuthenticated = this.isAuthenticatedSignal.asReadonly();
  isPlatformAdmin = computed(() => this.currentUserSignal()?.is_platform_admin || false);

  constructor() {
    this.initializeAuth();
  }

  /**
   * Initialize authentication on app startup
   */
  private initializeAuth(): void {
    const token = this.storage.get<string>(environment.storage.tokenKey);
    const user = this.storage.get<CurrentUser>(environment.storage.userKey);

    if (token && user) {
      this.currentUserSignal.set(user);
      this.isAuthenticatedSignal.set(true);
    }
  }

  /**
   * Login with username and password
   */
  login(credentials: LoginCredentials): Observable<LoginResponse> {
    // Send as JSON instead of form-urlencoded
    return this.api.post<LoginResponse>('auth/login', credentials).pipe(
      tap(response => {
        this.handleLoginSuccess(response);
      }),
      catchError(error => {
        console.error('Login error:', error);
        return throwError(() => error);
      })
    );
  }

  /**
   * Handle successful login
   */
  private handleLoginSuccess(response: LoginResponse): void {
    // Store tokens
    this.storage.set(environment.storage.tokenKey, response.access_token);
    this.storage.set(environment.storage.refreshTokenKey, response.refresh_token);

    // Create user object
    const user: CurrentUser = {
      user_id: response.user_id,
      username: response.username,
      email: response.email,
      tenant_id: response.tenant_id,
      user_type: 'admin', // Will be in response
      roles: response.roles,
      permissions: response.permissions,
      is_platform_admin: response.roles.includes('platform_admin')
    };

    // Store user
    this.storage.set(environment.storage.userKey, user);

    // Update signals
    this.currentUserSignal.set(user);
    this.isAuthenticatedSignal.set(true);
  }

  /**
   * Logout
   */
  logout(): void {
    // Call logout endpoint
    this.api.post('auth/logout', {}).subscribe();

    // Clear storage
    this.storage.remove(environment.storage.tokenKey);
    this.storage.remove(environment.storage.refreshTokenKey);
    this.storage.remove(environment.storage.userKey);

    // Update signals
    this.currentUserSignal.set(null);
    this.isAuthenticatedSignal.set(false);

    // Navigate to login
    this.router.navigate(['/auth/login']);
  }

  /**
   * Refresh access token
   */
  refreshToken(): Observable<LoginResponse> {
    const refreshToken = this.storage.get<string>(environment.storage.refreshTokenKey);

    if (!refreshToken) {
      return throwError(() => ({ message: 'No refresh token found' }));
    }

    return this.api.post<LoginResponse>('auth/refresh', { refresh_token: refreshToken }).pipe(
      tap(response => {
        this.handleLoginSuccess(response);
      }),
      catchError(error => {
        this.logout();
        return throwError(() => error);
      })
    );
  }

  /**
   * Get current user info from server
   */
  getCurrentUserInfo(): Observable<CurrentUser> {
    return this.api.get<CurrentUser>('auth/me').pipe(
      tap(user => {
        this.storage.set(environment.storage.userKey, user);
        this.currentUserSignal.set(user);
      })
    );
  }

  /**
   * Change password
   */
  changePassword(currentPassword: string, newPassword: string): Observable<any> {
    return this.api.post('auth/change-password', {
      current_password: currentPassword,
      new_password: newPassword
    });
  }

  /**
   * Get access token
   */
  getAccessToken(): string | null {
    return this.storage.get<string>(environment.storage.tokenKey);
  }

  /**
   * Get refresh token
   */
  getRefreshToken(): string | null {
    return this.storage.get<string>(environment.storage.refreshTokenKey);
  }

  /**
   * Check if user has permission
   */
  hasPermission(permission: string): boolean {
    const user = this.currentUserSignal();
    if (!user) return false;
    
    // Platform admins have all permissions
    if (user.is_platform_admin || user.permissions.includes('*:*')) {
      return true;
    }

    return user.permissions.includes(permission);
  }

  /**
   * Check if user has all permissions
   */
  hasAllPermissions(permissions: string[]): boolean {
    return permissions.every(permission => this.hasPermission(permission));
  }

  /**
   * Check if user has any permission
   */
  hasAnyPermission(permissions: string[]): boolean {
    return permissions.some(permission => this.hasPermission(permission));
  }

  /**
   * Check if user has role
   */
  hasRole(role: string): boolean {
    const user = this.currentUserSignal();
    if (!user) return false;
    
    return user.roles.includes(role);
  }

  /**
   * Check if user has any role
   */
  hasAnyRole(roles: string[]): boolean {
    return roles.some(role => this.hasRole(role));
  }
}