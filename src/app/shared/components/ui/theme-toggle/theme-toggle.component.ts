import { Component, inject, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService, Theme } from '@core/services/theme.service';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="theme-toggle-wrapper">
      <button 
        class="theme-toggle-button"
        (click)="toggleMenu($event)"
        type="button"
        [attr.aria-label]="'Switch theme'"
        [attr.aria-expanded]="showMenu"
      >
        <!-- Light Mode Icon -->
        @if (!isDarkMode()) {
          <svg class="theme-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
          </svg>
        }
        
        <!-- Dark Mode Icon -->
        @if (isDarkMode()) {
          <svg class="theme-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
          </svg>
        }
      </button>

      <!-- Dropdown Menu -->
      @if (showMenu) {
        <div class="theme-menu" (click)="$event.stopPropagation()">
          <button 
            class="theme-option"
            [class.active]="currentTheme() === 'light'"
            (click)="setTheme('light')"
            type="button"
          >
            <div class="option-icon">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
              </svg>
            </div>
            <div class="option-content">
              <span class="option-label">Light</span>
              <span class="option-description">Bright and clear</span>
            </div>
            @if (currentTheme() === 'light') {
              <svg class="check-icon" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
            }
          </button>

          <button 
            class="theme-option"
            [class.active]="currentTheme() === 'dark'"
            (click)="setTheme('dark')"
            type="button"
          >
            <div class="option-icon">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
              </svg>
            </div>
            <div class="option-content">
              <span class="option-label">Dark</span>
              <span class="option-description">Easy on the eyes</span>
            </div>
            @if (currentTheme() === 'dark') {
              <svg class="check-icon" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
            }
          </button>

          <button 
            class="theme-option"
            [class.active]="currentTheme() === 'auto'"
            (click)="setTheme('auto')"
            type="button"
          >
            <div class="option-icon">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
            </div>
            <div class="option-content">
              <span class="option-label">System</span>
              <span class="option-description">Match system preference</span>
            </div>
            @if (currentTheme() === 'auto') {
              <svg class="check-icon" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
            }
          </button>
        </div>
      }
    </div>
  `,
  styles: [`
    .theme-toggle-wrapper {
      position: relative;
    }

    .theme-toggle-button {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 0.75rem;
      background: none;
      border: none;
      color: rgb(82, 82, 82);
      cursor: pointer;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .theme-toggle-button:hover {
      background-color: rgba(99, 102, 241, 0.1);
      color: rgb(99, 102, 241);
      transform: scale(1.05);
    }

    .theme-toggle-button:active {
      transform: scale(0.95);
    }

    .theme-icon {
      width: 1.25rem;
      height: 1.25rem;
      stroke-width: 2;
    }

    .theme-menu {
      position: absolute;
      top: calc(100% + 0.5rem);
      right: 0;
      min-width: 16rem;
      background: rgba(255, 255, 255, 0.98);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-radius: 1rem;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
      border: 1px solid rgba(148, 163, 184, 0.2);
      padding: 0.5rem;
      z-index: 50;
      animation: slideIn 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(-8px) scale(0.96);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    .theme-option {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      width: 100%;
      padding: 0.75rem 0.875rem;
      border: none;
      background: none;
      border-radius: 0.625rem;
      cursor: pointer;
      transition: all 0.2s;
      text-align: left;
    }

    .theme-option:hover {
      background-color: rgba(99, 102, 241, 0.05);
    }

    .theme-option.active {
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%);
    }

    .option-icon {
      flex-shrink: 0;
      width: 2rem;
      height: 2rem;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 0.5rem;
      background-color: rgba(99, 102, 241, 0.1);
      color: rgb(99, 102, 241);
    }

    .theme-option.active .option-icon {
      background: linear-gradient(135deg, rgb(99, 102, 241) 0%, rgb(168, 85, 247) 100%);
      color: white;
      box-shadow: 0 2px 8px rgba(99, 102, 241, 0.3);
    }

    .option-icon svg {
      width: 1.125rem;
      height: 1.125rem;
      stroke-width: 2;
    }

    .option-content {
      flex: 1;
      min-width: 0;
    }

    .option-label {
      display: block;
      font-size: 0.875rem;
      font-weight: 600;
      color: rgb(23, 23, 23);
      line-height: 1.2;
    }

    .option-description {
      display: block;
      font-size: 0.75rem;
      color: rgb(115, 115, 115);
      line-height: 1.2;
      margin-top: 0.125rem;
    }

    .check-icon {
      flex-shrink: 0;
      width: 1.125rem;
      height: 1.125rem;
      color: rgb(99, 102, 241);
    }

    /* Dark Mode Styles */
    :host-context(.dark) .theme-menu {
      background: rgba(15, 23, 42, 0.98);
      border-color: rgba(71, 85, 105, 0.3);
    }

    :host-context(.dark) .theme-toggle-button {
      color: rgb(203, 213, 225);
    }

    :host-context(.dark) .theme-toggle-button:hover {
      background-color: rgba(99, 102, 241, 0.2);
      color: rgb(167, 139, 250);
    }

    :host-context(.dark) .option-label {
      color: rgb(248, 250, 252);
    }

    :host-context(.dark) .option-description {
      color: rgb(148, 163, 184);
    }

    :host-context(.dark) .theme-option:hover {
      background-color: rgba(99, 102, 241, 0.1);
    }
  `]
})
export class ThemeToggleComponent {
  private themeService = inject(ThemeService);
  
  currentTheme = this.themeService.currentTheme;
  isDarkMode = this.themeService.isDarkMode;
  showMenu = false;

  toggleMenu(event: Event): void {
    event.stopPropagation();
    this.showMenu = !this.showMenu;
  }

  setTheme(theme: Theme): void {
    this.themeService.setTheme(theme);
    this.showMenu = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    // Close menu when clicking outside
    this.showMenu = false;
  }
}