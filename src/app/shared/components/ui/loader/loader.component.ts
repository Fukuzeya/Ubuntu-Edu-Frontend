import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

type LoaderSize = 'sm' | 'md' | 'lg' | 'xl';
type LoaderVariant = 'primary' | 'secondary' | 'white';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="containerClasses">
      <div [class]="spinnerClasses"></div>
      @if (text) {
        <p class="loader-text">{{ text }}</p>
      }
    </div>
  `,
  styles: [`
    .loader-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
    }

    .loader-fullscreen {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(255, 255, 255, 0.9);
      z-index: 9999;
    }

    .spinner {
      border-radius: 50%;
      border-style: solid;
      animation: spin 0.8s linear infinite;
    }

    .spinner-sm {
      width: 1rem;
      height: 1rem;
      border-width: 2px;
    }

    .spinner-md {
      width: 2rem;
      height: 2rem;
      border-width: 3px;
    }

    .spinner-lg {
      width: 3rem;
      height: 3rem;
      border-width: 4px;
    }

    .spinner-xl {
      width: 4rem;
      height: 4rem;
      border-width: 4px;
    }

    .spinner-primary {
      border-color: rgb(229, 229, 229);
      border-top-color: rgb(37, 99, 235);
    }

    .spinner-secondary {
      border-color: rgb(229, 229, 229);
      border-top-color: rgb(79, 70, 229);
    }

    .spinner-white {
      border-color: rgba(255, 255, 255, 0.3);
      border-top-color: white;
    }

    .loader-text {
      font-size: 0.875rem;
      color: rgb(115, 115, 115);
      margin: 0;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class LoaderComponent {
  @Input() size: LoaderSize = 'md';
  @Input() variant: LoaderVariant = 'primary';
  @Input() text?: string;
  @Input() fullscreen = false;

  get containerClasses(): string {
    const classes = ['loader-container'];
    if (this.fullscreen) classes.push('loader-fullscreen');
    return classes.join(' ');
  }

  get spinnerClasses(): string {
    return `spinner spinner-${this.size} spinner-${this.variant}`;
  }
}