import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { TenantService } from '../../services/tenant.service';
import { NotificationService } from '@core/services/notification.service';
import { Tenant } from '../../models/tenant.model';
import { PageHeaderComponent } from '@shared/components/layout/page-header/page-header.component';
import { ButtonComponent } from '@shared/components/ui/button/button.component';
import { BadgeComponent } from '@shared/components/ui/badge/badge.component';
import { EmptyStateComponent } from '@shared/components/ui/empty-state/empty-state.component';
import { LoaderComponent } from '@shared/components/ui/loader/loader.component';

@Component({
  selector: 'app-tenant-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    PageHeaderComponent,
    ButtonComponent,
    BadgeComponent,
    EmptyStateComponent,
    LoaderComponent
  ],
  templateUrl: './tenant-list.component.html'
})
export class TenantListComponent implements OnInit {
  private tenantService = inject(TenantService);
  private notificationService = inject(NotificationService);
  private router = inject(Router);

  tenants = signal<Tenant[]>([]);
  loading = signal(true);
  currentPage = signal(1);
  totalPages = signal(1);
  total = signal(0);
  pageSize = 50;

  searchTerm = signal('');
  statusFilter = signal<string>('');
  schoolTypeFilter = signal<string>('');

  // Computed values for stats
  getStatusCount(status: string): number {
    return this.tenants().filter(t => t.status === status).length;
  }

  ngOnInit(): void {
    this.loadTenants();
  }

  loadTenants(): void {
    this.loading.set(true);

    this.tenantService.getTenants({
      page: this.currentPage(),
      page_size: this.pageSize,
      search: this.searchTerm() || undefined,
      status: this.statusFilter() || undefined,
      school_type: this.schoolTypeFilter() || undefined
    }).subscribe({
      next: (response) => {
        this.tenants.set(response.items);
        this.total.set(response.total);
        this.totalPages.set(response.total_pages);
        this.loading.set(false);
      },
      error: (error) => {
        this.notificationService.error('Failed to load tenants');
        this.loading.set(false);
      }
    });
  }

  onSearch(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchTerm.set(target.value);
    this.currentPage.set(1);
    this.debounceSearch();
  }

  private searchTimeout: any;
  private debounceSearch(): void {
    clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => {
      this.loadTenants();
    }, 300);
  }

  onStatusFilter(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.statusFilter.set(target.value);
    this.currentPage.set(1);
    this.loadTenants();
  }

  onSchoolTypeFilter(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.schoolTypeFilter.set(target.value);
    this.currentPage.set(1);
    this.loadTenants();
  }

  clearFilters(): void {
    this.searchTerm.set('');
    this.statusFilter.set('');
    this.schoolTypeFilter.set('');
    this.currentPage.set(1);
    this.loadTenants();
  }

  viewTenant(id: number): void {
    this.router.navigate(['/platform/tenants', id]);
  }

  createTenant(): void {
    this.router.navigate(['/platform/tenants/create']);
  }

  getStatusVariant(status: string): 'success' | 'error' | 'warning' | 'info' {
    switch (status) {
      case 'active': return 'success';
      case 'suspended': return 'error';
      case 'trial': return 'warning';
      case 'cancelled': return 'error';
      default: return 'info';
    }
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  nextPage(): void {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update(page => page + 1);
      this.loadTenants();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  previousPage(): void {
    if (this.currentPage() > 1) {
      this.currentPage.update(page => page - 1);
      this.loadTenants();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}