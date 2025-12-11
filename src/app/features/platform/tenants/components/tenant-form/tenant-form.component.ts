import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TenantService } from '../../services/tenant.service';
import { NotificationService } from '@core/services/notification.service';
import { Tenant, SchoolType } from '../../models/tenant.model';
import { ButtonComponent } from '@shared/components/ui/button/button.component';
import { LoaderComponent } from '@shared/components/ui/loader/loader.component';

@Component({
  selector: 'app-tenant-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonComponent, LoaderComponent],
  templateUrl: './tenant-form.component.html'
})
export class TenantFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private tenantService = inject(TenantService);
  private notificationService = inject(NotificationService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  tenantForm: FormGroup;
  loading = signal(false);
  submitting = signal(false);
  isEditMode = signal(false);
  tenantId: number | null = null;

  schoolTypes: { value: SchoolType; label: string }[] = [
    { value: 'government_primary', label: 'Government Primary' },
    { value: 'government_secondary', label: 'Government Secondary' },
    { value: 'private_primary', label: 'Private Primary' },
    { value: 'private_secondary', label: 'Private Secondary' },
    { value: 'mixed', label: 'Mixed' }
  ];

  provinces = [
    'Harare', 'Bulawayo', 'Manicaland', 'Mashonaland Central', 
    'Mashonaland East', 'Mashonaland West', 'Masvingo', 
    'Matabeleland North', 'Matabeleland South', 'Midlands'
  ];

  currencies = ['USD', 'ZiG', 'ZAR', 'GBP', 'EUR'];

  constructor() {
    this.tenantForm = this.fb.group({
      // Basic Information
      school_name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(255)]],
      school_code: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50), Validators.pattern(/^[A-Z0-9]+$/)]],
      subdomain: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100), Validators.pattern(/^[a-z0-9-]+$/)]],
      school_type: ['', Validators.required],
      
      // Contact Information
      email: ['', [Validators.required, Validators.email]],
      phone_number: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(20)]],
      whatsapp_number: ['', [Validators.minLength(10), Validators.maxLength(20)]],
      
      // Location
      physical_address: [''],
      city: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      province: ['', Validators.required],
      country: ['Zimbabwe'],
      
      // Registration
      registration_number: ['', Validators.maxLength(100)],
      
      // Capacity
      max_students: [500, [Validators.required, Validators.min(10), Validators.max(10000)]],
      max_staff: [50, [Validators.required, Validators.min(1), Validators.max(1000)]],
      storage_limit_gb: [10, [Validators.required, Validators.min(1), Validators.max(1000)]],
      
      // Server Configuration
      has_local_server: [false],
      local_server_id: ['', Validators.maxLength(100)],
      
      // Settings
      default_currency: ['USD', Validators.required],
      academic_year_start_month: [1, [Validators.required, Validators.min(1), Validators.max(12)]]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditMode.set(true);
      this.tenantId = Number(id);
      this.loadTenant(this.tenantId);
      
      // Disable immutable fields in edit mode
      this.tenantForm.get('school_code')?.disable();
      this.tenantForm.get('subdomain')?.disable();
    }
  }

  loadTenant(id: number): void {
    this.loading.set(true);
    this.tenantService.getTenantById(id).subscribe({
      next: (tenant) => {
        this.tenantForm.patchValue(tenant);
        this.loading.set(false);
      },
      error: () => {
        this.notificationService.error('Failed to load tenant');
        this.loading.set(false);
        this.goBack();
      }
    });
  }

  onSubmit(): void {
    if (this.tenantForm.invalid) {
      Object.keys(this.tenantForm.controls).forEach(key => {
        this.tenantForm.get(key)?.markAsTouched();
      });
      this.notificationService.warning('Please fill in all required fields correctly');
      return;
    }

    this.submitting.set(true);
    const formValue = this.tenantForm.getRawValue();

    if (this.isEditMode() && this.tenantId) {
      // Update existing tenant
      this.tenantService.updateTenant(this.tenantId, formValue).subscribe({
        next: (tenant) => {
          this.notificationService.success('Tenant updated successfully');
          this.router.navigate(['/platform/tenants', tenant.id]);
        },
        error: (error) => {
          this.notificationService.error(error.message || 'Failed to update tenant');
          this.submitting.set(false);
        }
      });
    } else {
      // Create new tenant
      this.tenantService.createTenant(formValue).subscribe({
        next: (tenant) => {
          this.notificationService.success('Tenant created successfully');
          this.router.navigate(['/platform/tenants', tenant.id]);
        },
        error: (error) => {
          this.notificationService.error(error.message || 'Failed to create tenant');
          this.submitting.set(false);
        }
      });
    }
  }

  goBack(): void {
    if (this.isEditMode() && this.tenantId) {
      this.router.navigate(['/platform/tenants', this.tenantId]);
    } else {
      this.router.navigate(['/platform/tenants']);
    }
  }

  // Helper methods for form validation
  isFieldInvalid(fieldName: string): boolean {
    const field = this.tenantForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getFieldError(fieldName: string): string {
    const field = this.tenantForm.get(fieldName);
    if (field?.hasError('required')) return 'This field is required';
    if (field?.hasError('email')) return 'Invalid email address';
    if (field?.hasError('minlength')) {
      return `Minimum ${field.errors?.['minlength'].requiredLength} characters required`;
    }
    if (field?.hasError('maxlength')) {
      return `Maximum ${field.errors?.['maxlength'].requiredLength} characters allowed`;
    }
    if (field?.hasError('min')) {
      return `Minimum value is ${field.errors?.['min'].min}`;
    }
    if (field?.hasError('max')) {
      return `Maximum value is ${field.errors?.['max'].max}`;
    }
    if (field?.hasError('pattern')) {
      if (fieldName === 'school_code') return 'Only uppercase letters and numbers allowed';
      if (fieldName === 'subdomain') return 'Only lowercase letters, numbers, and hyphens allowed';
    }
    return '';
  }

  // Auto-format helpers
  onSchoolCodeInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    input.value = input.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    this.tenantForm.get('school_code')?.setValue(input.value);
  }

  onSubdomainInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    input.value = input.value.toLowerCase().replace(/[^a-z0-9-]/g, '');
    this.tenantForm.get('subdomain')?.setValue(input.value);
  }

  generateSubdomain(): void {
    const schoolName = this.tenantForm.get('school_name')?.value;
    if (schoolName && !this.isEditMode()) {
      const subdomain = schoolName
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, '-')
        .substring(0, 50);
      this.tenantForm.get('subdomain')?.setValue(subdomain);
    }
  }
}