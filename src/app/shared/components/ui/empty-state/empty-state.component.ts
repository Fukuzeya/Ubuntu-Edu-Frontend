import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  templateUrl: './empty-state.component.html',
  styles: [`
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 3rem 1.5rem;
      text-align: center;
    }

    .empty-icon {
      width: 4rem;
      height: 4rem;
      margin-bottom: 1rem;
      color: rgb(212, 212, 212);
    }

    .empty-title {
      font-size: 1.125rem;
      font-weight: 600;
      color: rgb(23, 23, 23);
      margin-bottom: 0.5rem;
    }

    .empty-description {
      font-size: 0.875rem;
      color: rgb(115, 115, 115);
      margin-bottom: 1.5rem;
      max-width: 28rem;
    }
  `]
})
export class EmptyStateComponent {
  @Input() icon = '📭';
  @Input() title = 'No data found';
  @Input() description = 'There are no items to display at the moment.';
  @Input() actionLabel?: string;
  
  @Output() action = new EventEmitter<void>();

  onAction(): void {
    this.action.emit();
  }
}