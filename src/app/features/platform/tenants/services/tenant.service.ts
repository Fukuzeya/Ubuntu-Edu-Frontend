import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService, PaginatedResponse } from '@core/services/api.service';
import { API_ENDPOINTS } from '@core/constants/api-endpoints';
import { Tenant, TenantCreate, TenantUpdate, TenantStatusUpdate } from '../models/tenant.model';

@Injectable({
  providedIn: 'root'
})
export class TenantService {
  private api = inject(ApiService);

  /**
   * Get all tenants (paginated)
   */
  getTenants(params?: {
    page?: number;
    page_size?: number;
    status?: string;
    school_type?: string;
    search?: string;
  }): Observable<PaginatedResponse<Tenant>> {
    return this.api.get<PaginatedResponse<Tenant>>(API_ENDPOINTS.PLATFORM.TENANTS, params);
  }

  /**
   * Get tenant by ID
   */
  getTenantById(id: number): Observable<Tenant> {
    return this.api.get<Tenant>(API_ENDPOINTS.PLATFORM.TENANT_BY_ID(id));
  }

  /**
   * Get tenant by subdomain
   */
  getTenantBySubdomain(subdomain: string): Observable<Tenant> {
    return this.api.get<Tenant>(API_ENDPOINTS.PLATFORM.TENANT_BY_SUBDOMAIN(subdomain));
  }

  /**
   * Create new tenant
   */
  createTenant(data: TenantCreate): Observable<Tenant> {
    return this.api.post<Tenant>(API_ENDPOINTS.PLATFORM.TENANTS, data);
  }

  /**
   * Update tenant
   */
  updateTenant(id: number, data: TenantUpdate): Observable<Tenant> {
    return this.api.patch<Tenant>(API_ENDPOINTS.PLATFORM.TENANT_BY_ID(id), data);
  }

  /**
   * Update tenant status
   */
  updateTenantStatus(id: number, data: TenantStatusUpdate): Observable<Tenant> {
    return this.api.patch<Tenant>(API_ENDPOINTS.PLATFORM.TENANT_STATUS(id), data);
  }

  /**
   * Delete tenant
   */
  deleteTenant(id: number, reason: string): Observable<void> {
    return this.api.delete<void>(API_ENDPOINTS.PLATFORM.TENANT_BY_ID(id), { reason });
  }

  /**
   * Advanced search
   */
  searchTenants(filters: any): Observable<PaginatedResponse<Tenant>> {
    return this.api.get<PaginatedResponse<Tenant>>(API_ENDPOINTS.PLATFORM.TENANTS_SEARCH, filters);
  }

  /**
   * Get tenant health
   */
  getTenantHealth(id: number): Observable<any> {
    return this.api.get<any>(API_ENDPOINTS.PLATFORM.TENANT_HEALTH(id));
  }

  /**
   * Get tenants requiring attention
   */
  getTenantsRequiringAttention(): Observable<any> {
    return this.api.get<any>(API_ENDPOINTS.PLATFORM.TENANTS_ATTENTION);
  }

  /**
   * Get platform overview
   */
  getPlatformOverview(): Observable<any> {
    return this.api.get<any>(API_ENDPOINTS.PLATFORM.ANALYTICS.OVERVIEW);
  }

  /**
   * Get growth analysis
   */
  getGrowthAnalysis(params?: { start_date?: string; end_date?: string }): Observable<any> {
    return this.api.get<any>(API_ENDPOINTS.PLATFORM.ANALYTICS.GROWTH, params);
  }

  /**
   * Get churn risk analysis
   */
  getChurnRiskAnalysis(): Observable<any> {
    return this.api.get<any>(API_ENDPOINTS.PLATFORM.ANALYTICS.CHURN_RISK);
  }
}