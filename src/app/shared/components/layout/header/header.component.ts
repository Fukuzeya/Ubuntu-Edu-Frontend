import { Component, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { ThemeToggleComponent } from '@shared/components/ui/theme-toggle/theme-toggle.component';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, ThemeToggleComponent],
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  @Output() menuToggle = new EventEmitter<void>();
  
  private authService = inject(AuthService);
  private router = inject(Router);

  currentUser = this.authService.currentUser;
  showUserMenu = false;

  toggleMenu(): void {
    this.menuToggle.emit();
  }

  toggleUserMenu(): void {
    this.showUserMenu = !this.showUserMenu;
  }

  logout(): void {
    this.authService.logout();
    this.showUserMenu = false;
  }

  navigateToProfile(): void {
    this.router.navigate(['/settings/profile']);
    this.showUserMenu = false;
  }

  navigateToSettings(): void {
    this.router.navigate(['/settings']);
    this.showUserMenu = false;
  }

  getUserInitials(): string {
    const user = this.currentUser();
    if (!user) return 'U';
    return user.username.substring(0, 2).toUpperCase();
  }
}