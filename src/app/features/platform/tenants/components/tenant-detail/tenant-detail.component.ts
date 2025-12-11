import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TenantService } from '../../services/tenant.service';
import { NotificationService } from '@core/services/notification.service';
import { Tenant } from '../../models/tenant.model';
import { BadgeComponent } from '@shared/components/ui/badge/badge.component';
import { ButtonComponent } from '@shared/components/ui/button/button.component';
import { LoaderComponent } from '@shared/components/ui/loader/loader.component';
import { ModalComponent } from '@shared/components/ui/modal/modal.component';

@Component({
  selector: 'app-tenant-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    BadgeComponent,
    ButtonComponent,
    LoaderComponent,
    ModalComponent
  ],
  templateUrl: './tenant-detail.component.html'
})
export class TenantDetailComponent implements OnInit {
  private tenantService = inject(TenantService);
  private notificationService = inject(NotificationService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  tenant = signal<Tenant | null>(null);
  healthData = signal<any>(null);
  loading = signal(true);
  healthLoading = signal(false);

  showDeleteModal = signal(false);
  showStatusModal = signal(false);
  deleteReason = signal('');
  newStatus = signal('');
  statusReason = signal('');

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.loadTenant(Number(id));
      this.loadTenantHealth(Number(id));
    }
  }

  loadTenant(id: number): void {
    this.loading.set(true);
    this.tenantService.getTenantById(id).subscribe({
      next: (tenant) => {
        this.tenant.set(tenant);
        this.loading.set(false);
      },
      error: () => {
        this.notificationService.error('Failed to load tenant details');
        this.loading.set(false);
        this.router.navigate(['/platform/tenants']);
      }
    });
  }

  loadTenantHealth(id: number): void {
    this.healthLoading.set(true);
    this.tenantService.getTenantHealth(id).subscribe({
      next: (health) => {
        this.healthData.set(health);
        this.healthLoading.set(false);
      },
      error: () => {
        this.healthLoading.set(false);
      }
    });
  }

  editTenant(): void {
    const tenant = this.tenant();
    if (tenant) {
      this.router.navigate(['/platform/tenants', tenant.id, 'edit']);
    }
  }

  openDeleteModal(): void {
    this.showDeleteModal.set(true);
  }

  closeDeleteModal(): void {
    this.showDeleteModal.set(false);
    this.deleteReason.set('');
  }

  confirmDelete(): void {
    const tenant = this.tenant();
    const reason = this.deleteReason();
    
    if (tenant && reason.length >= 10) {
      this.tenantService.deleteTenant(tenant.id, reason).subscribe({
        next: () => {
          this.notificationService.success('Tenant deleted successfully');
          this.closeDeleteModal();
          this.router.navigate(['/platform/tenants']);
        },
        error: (error) => {
          this.notificationService.error(error.message || 'Failed to delete tenant');
        }
      });
    }
  }

  openStatusModal(status: string): void {
    this.newStatus.set(status);
    this.showStatusModal.set(true);
  }

  closeStatusModal(): void {
    this.showStatusModal.set(false);
    this.newStatus.set('');
    this.statusReason.set('');
  }

  confirmStatusChange(): void {
    const tenant = this.tenant();
    const status = this.newStatus();
    const reason = this.statusReason();
    
    if (tenant && status) {
      this.tenantService.updateTenantStatus(tenant.id, {
        status: status as any,
        reason: reason || undefined
      }).subscribe({
        next: (updatedTenant) => {
          this.tenant.set(updatedTenant);
          this.notificationService.success('Tenant status updated successfully');
          this.closeStatusModal();
        },
        error: (error) => {
          this.notificationService.error(error.message || 'Failed to update status');
        }
      });
    }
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

  getHealthColor(score: number): string {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'error';
  }

  formatDate(date?: string): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  goBack(): void {
    this.router.navigate(['/platform/tenants']);
  }
}