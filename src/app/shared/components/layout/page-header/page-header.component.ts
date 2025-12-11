import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Breadcrumb {
  label: string;
  route?: string;
}

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white border-b border-neutral-200 px-4 py-6 sm:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto">
        @if (breadcrumbs && breadcrumbs.length > 0) {
          <nav class="breadcrumbs mb-4">
            @for (crumb of breadcrumbs; track crumb.label; let last = $last) {
              @if (crumb.route && !last) {
                <a [href]="crumb.route">{{ crumb.label }}</a>
                <span class="breadcrumb-separator">/</span>
              } @else {
                <span class="breadcrumb-current">{{ crumb.label }}</span>
              }
            }
          </nav>
        }
        
        <div class="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 class="text-2xl font-bold text-neutral-900">{{ title }}</h1>
            @if (subtitle) {
              <p class="mt-1 text-sm text-neutral-600">{{ subtitle }}</p>
            }
          </div>
          
          @if (hasActions) {
            <div class="flex items-center gap-3">
              <ng-content select="[actions]"></ng-content>
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class PageHeaderComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() breadcrumbs: Breadcrumb[] = [];
  @Input() hasActions = false;
}