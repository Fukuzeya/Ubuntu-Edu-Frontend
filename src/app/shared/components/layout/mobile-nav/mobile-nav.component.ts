import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

interface MobileNavItem {
  label: string;
  icon: string;
  route: string;
  badge?: number;
}

@Component({
  selector: 'app-mobile-nav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './mobile-nav.component.html'
})
export class MobileNavComponent {
  private authService = inject(AuthService);
  
  navItems: MobileNavItem[] = [
    { label: 'Home', icon: '🏠', route: '/dashboard' },
    { label: 'Students', icon: '👨‍🎓', route: '/students' },
    { label: 'Finance', icon: '💰', route: '/finance' },
    { label: 'More', icon: '⋯', route: '/settings' }
  ];
}