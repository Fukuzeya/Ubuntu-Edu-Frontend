import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

interface NavItem {
  label: string;
  icon: string;
  route?: string;
  badge?: string;
  children?: NavItem[];
  permission?: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html'
})
export class SidebarComponent {
  @Input() isOpen = false;
  @Output() closed = new EventEmitter<void>();

  private authService = inject(AuthService);
  currentUser = this.authService.currentUser();
  isPlatformAdmin = this.authService.isPlatformAdmin();

  expandedItems = new Set<string>();

  navigation: NavItem[] = [
    {
      label: 'Dashboard',
      icon: '📊',
      route: '/dashboard'
    },
    ...(this.isPlatformAdmin ? [{
      label: 'Platform',
      icon: '🏢',
      children: [
        { label: 'Tenants', icon: '🏫', route: '/platform/tenants' },
        { label: 'Analytics', icon: '📈', route: '/platform/analytics', permission: 'platform:analytics:view' }
      ]
    }] : []),
    {
      label: 'Students',
      icon: '👨‍🎓',
      route: '/students',
      permission: 'student:view'
    },
    {
      label: 'Finance',
      icon: '💰',
      children: [
        { label: 'Invoices', icon: '📄', route: '/finance/invoices' },
        { label: 'Payments', icon: '💳', route: '/finance/payments' }
      ]
    },
    {
      label: 'Security',
      icon: '🔐',
      children: [
        { label: 'Users', icon: '👥', route: '/security/users', permission: 'security:user:view' },
        { label: 'Roles', icon: '🎭', route: '/security/roles', permission: 'security:role:view' }
      ]
    },
    {
      label: 'Settings',
      icon: '⚙️',
      route: '/settings'
    }
  ];

  close(): void {
    this.closed.emit();
  }

  toggleItem(label: string): void {
    if (this.expandedItems.has(label)) {
      this.expandedItems.delete(label);
    } else {
      this.expandedItems.add(label);
    }
  }

  isExpanded(label: string): boolean {
    return this.expandedItems.has(label);
  }

  hasPermission(permission?: string): boolean {
    if (!permission) return true;
    return this.authService.hasPermission(permission);
  }

  getUserInitials(): string {
    if (!this.currentUser) return 'U';
    return this.currentUser.username.substring(0, 2).toUpperCase();
  }
}