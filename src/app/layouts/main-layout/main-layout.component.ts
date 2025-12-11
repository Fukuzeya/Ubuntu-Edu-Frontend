import { Component, signal, effect, Renderer2, inject } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '@shared/components/layout/header/header.component';
import { SidebarComponent } from '@shared/components/layout/sidebar/sidebar.component';
import { MobileNavComponent } from '@shared/components/layout/mobile-nav/mobile-nav.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    HeaderComponent,
    SidebarComponent,
    MobileNavComponent
  ],
  templateUrl: './main-layout.component.html'
})
export class MainLayoutComponent {
  private renderer = inject(Renderer2);
  private document = inject(DOCUMENT);
  
  sidebarOpen = signal(false);

  constructor() {
    // Effect to handle body scroll lock when sidebar is open on mobile
    effect(() => {
      const isOpen = this.sidebarOpen();
      
      if (window.innerWidth < 1024) { // Mobile/Tablet breakpoint
        if (isOpen) {
          this.renderer.addClass(this.document.body, 'sidebar-open');
        } else {
          this.renderer.removeClass(this.document.body, 'sidebar-open');
        }
      }
    });
  }

  toggleSidebar(): void {
    this.sidebarOpen.update(value => !value);
  }

  closeSidebar(): void {
    this.sidebarOpen.set(false);
  }
}