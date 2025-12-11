import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

type BadgeVariant = 'success' | 'error' | 'warning' | 'info' | 'primary' | 'neutral';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span [class]="'badge badge-' + variant">
      <ng-content></ng-content>
    </span>
  `,
  styles: [`
    .badge {
      display: inline-block;
      padding: 0.25rem 0.625rem;
      font-size: 0.75rem;
      font-weight: 600;
      line-height: 1;
      text-align: center;
      white-space: nowrap;
      border-radius: 9999px;
    }

    .badge-success {
      background-color: rgba(22, 163, 74, 0.1);
      color: rgb(22, 163, 74);
    }

    .badge-error {
      background-color: rgba(220, 38, 38, 0.1);
      color: rgb(220, 38, 38);
    }

    .badge-warning {
      background-color: rgba(217, 119, 6, 0.1);
      color: rgb(217, 119, 6);
    }

    .badge-info {
      background-color: rgba(37, 99, 235, 0.1);
      color: rgb(37, 99, 235);
    }

    .badge-primary {
      background-color: rgba(37, 99, 235, 0.1);
      color: rgb(37, 99, 235);
    }

    .badge-neutral {
      background-color: rgba(115, 115, 115, 0.1);
      color: rgb(64, 64, 64);
    }
  `]
})
export class BadgeComponent {
  @Input() variant: BadgeVariant = 'neutral';
}