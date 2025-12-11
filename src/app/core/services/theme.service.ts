import { Injectable, signal, effect, inject } from '@angular/core';
import { StorageService } from './storage.service';
import { DOCUMENT } from '@angular/common';

export type Theme = 'light' | 'dark' | 'auto';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private storage = inject(StorageService);
  private document = inject(DOCUMENT);
  private storageKey = 'ubuntu_edu_theme';

  private theme = signal<Theme>('light');
  private isDark = signal<boolean>(false);

  /**
   * Readonly signals
   */
  currentTheme = this.theme.asReadonly();
  isDarkMode = this.isDark.asReadonly();

  constructor() {
    this.initializeTheme();
    this.setupThemeEffect();
    this.watchSystemTheme();
  }

  /**
   * Initialize theme from storage or system preference
   */
  private initializeTheme(): void {
    const savedTheme = this.storage.get<Theme>(this.storageKey);
    
    if (savedTheme) {
      this.theme.set(savedTheme);
    } else if (this.prefersColorScheme('dark')) {
      this.theme.set('auto');
    }
  }

  /**
   * Setup effect to apply theme changes
   */
  private setupThemeEffect(): void {
    effect(() => {
      const theme = this.theme();
      const prefersDark = this.prefersColorScheme('dark');
      const shouldBeDark = theme === 'dark' || (theme === 'auto' && prefersDark);

      this.isDark.set(shouldBeDark);
      this.applyTheme(shouldBeDark);
    });
  }

  /**
   * Apply theme to document
   */
  private applyTheme(isDark: boolean): void {
    const html = this.document.documentElement;
    
    if (isDark) {
      html.classList.add('dark');
      html.setAttribute('data-theme', 'dark');
    } else {
      html.classList.remove('dark');
      html.setAttribute('data-theme', 'light');
    }

    // Also update meta theme-color for mobile browsers
    this.updateMetaThemeColor(isDark);
  }

  /**
   * Update meta theme color for mobile browsers
   */
  private updateMetaThemeColor(isDark: boolean): void {
    const metaThemeColor = this.document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', isDark ? '#0f172a' : '#ffffff');
    }
  }

  /**
   * Set theme
   */
  setTheme(theme: Theme): void {
    this.theme.set(theme);
    this.storage.set(this.storageKey, theme);
  }

  /**
   * Toggle theme between light and dark
   */
  toggleTheme(): void {
    const current = this.theme();
    if (current === 'light') {
      this.setTheme('dark');
    } else if (current === 'dark') {
      this.setTheme('light');
    } else {
      // If auto, toggle to opposite of current system preference
      this.setTheme(this.prefersColorScheme('dark') ? 'light' : 'dark');
    }
  }

  /**
   * Check system color scheme preference
   */
  private prefersColorScheme(scheme: 'light' | 'dark'): boolean {
    return window.matchMedia(`(prefers-color-scheme: ${scheme})`).matches;
  }

  /**
   * Listen to system theme changes
   */
  private watchSystemTheme(): void {
    const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    darkModeQuery.addEventListener('change', (e) => {
      if (this.theme() === 'auto') {
        this.isDark.set(e.matches);
        this.applyTheme(e.matches);
      }
    });
  }
}