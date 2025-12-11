import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

type StatsVariant = 'primary' | 'success' | 'warning' | 'error' | 'neutral';

@Component({
  selector: 'app-stats-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card card-hoverable">
      <div class="p-6">
        <div class="flex items-center justify-between mb-4">
          <div [class]="iconClasses">
            {{ icon }}
          </div>
          @if (trend !== undefined) {
            <div [class]="trendClasses">
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 16 16" 
                fill="currentColor"
                [class.rotate-180]="trend < 0"
              >
                <path d="M8 3l5 5H3l5-5z"/>
              </svg>
              <span class="text-xs font-semibold">{{ Math.abs(trend) }}%</span>
            </div>
          }
        </div>

        <div>
          <p class="text-3xl font-bold text-neutral-900 mb-1">{{ value }}</p>
          <p class="text-sm text-neutral-600">{{ label }}</p>
          @if (subtitle) {
            <p class="text-xs text-neutral-500 mt-1">{{ subtitle }}</p>
          }
        </div>
      </div>
    </div>
  `
})
export class StatsCardComponent {
  @Input() icon = '📊';
  @Input() value: string | number = '0';
  @Input() label = 'Label';
  @Input() subtitle = '';
  @Input() variant: StatsVariant = 'primary';
  @Input() trend?: number;

  Math = Math;

  get iconClasses(): string {
    const base = 'w-12 h-12 rounded-lg flex items-center justify-center text-2xl';
    const variants = {
      primary: 'bg-primary-100 text-primary-600',
      success: 'bg-success-100 text-success-600',
      warning: 'bg-warning-100 text-warning-600',
      error: 'bg-error-100 text-error-600',
      neutral: 'bg-neutral-100 text-neutral-600'
    };
    return `${base} ${variants[this.variant]}`;
  }

  get trendClasses(): string {
    const base = 'flex items-center gap-1';
    if (this.trend === undefined) return base;
    return `${base} ${this.trend >= 0 ? 'text-success-600' : 'text-error-600'}`;
  }
}