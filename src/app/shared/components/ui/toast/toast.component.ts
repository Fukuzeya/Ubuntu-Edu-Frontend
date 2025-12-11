import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '@core/services/notification.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.component.html',
  styles: [`
    :host {
      display: block;
      pointer-events: none;
    }

    .toast-container {
      position: fixed;
      top: 5rem;
      right: 1rem;
      z-index: 99999;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      max-width: 26rem;
      width: calc(100vw - 2rem);
      pointer-events: none;
    }

    @media (max-width: 640px) {
      .toast-container {
        top: 4.5rem;
        left: 1rem;
        right: 1rem;
        max-width: none;
      }
    }

    .toast {
      position: relative;
      background: rgba(255, 255, 255, 0.98);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-radius: 1rem;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.05);
      padding: 1rem 1.25rem;
      display: flex;
      align-items: flex-start;
      gap: 0.875rem;
      border-left: 4px solid;
      pointer-events: auto;
      animation: slideInRight 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      overflow: hidden;
      min-width: 300px;
    }

    .toast-success { border-left-color: rgb(16, 185, 129); }
    .toast-error { border-left-color: rgb(239, 68, 68); }
    .toast-warning { border-left-color: rgb(249, 115, 22); }
    .toast-info { border-left-color: rgb(99, 102, 241); }

    .toast-icon {
      flex-shrink: 0;
      width: 2.25rem;
      height: 2.25rem;
      border-radius: 0.75rem;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.125rem;
      font-weight: 700;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .toast-success .toast-icon {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(5, 150, 105, 0.15) 100%);
      color: rgb(5, 150, 105);
    }

    .toast-error .toast-icon {
      background: linear-gradient(135deg, rgba(239, 68, 68, 0.15) 0%, rgba(220, 38, 38, 0.15) 100%);
      color: rgb(220, 38, 38);
    }

    .toast-warning .toast-icon {
      background: linear-gradient(135deg, rgba(249, 115, 22, 0.15) 0%, rgba(234, 88, 12, 0.15) 100%);
      color: rgb(234, 88, 12);
    }

    .toast-info .toast-icon {
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(79, 70, 229, 0.15) 100%);
      color: rgb(79, 70, 229);
    }

    .toast-content {
      flex: 1;
      min-width: 0;
    }

    .toast-title {
      font-size: 0.9375rem;
      font-weight: 600;
      color: rgb(23, 23, 23);
      margin: 0 0 0.25rem 0;
      line-height: 1.3;
    }

    .toast-message {
      font-size: 0.875rem;
      color: rgb(82, 82, 82);
      margin: 0;
      line-height: 1.4;
    }

    .toast-close {
      flex-shrink: 0;
      background: none;
      border: none;
      width: 2rem;
      height: 2rem;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 0.5rem;
      cursor: pointer;
      color: rgb(163, 163, 163);
      transition: all 0.2s;
      margin: -0.25rem -0.5rem -0.25rem 0;
    }

    .toast-close:hover {
      background-color: rgba(0, 0, 0, 0.05);
      color: rgb(23, 23, 23);
      transform: scale(1.1);
    }

    @keyframes slideInRight {
      from {
        transform: translateX(120%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }

    @keyframes slideOutRight {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(120%);
        opacity: 0;
      }
    }

    .toast.removing {
      animation: slideOutRight 0.2s cubic-bezier(0.4, 0, 1, 1) forwards;
    }

    /* Dark mode support */
    :host-context(.dark) .toast {
      background: rgba(30, 41, 59, 0.98);
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(71, 85, 105, 0.3);
    }

    :host-context(.dark) .toast-title {
      color: rgb(248, 250, 252);
    }

    :host-context(.dark) .toast-message {
      color: rgb(203, 213, 225);
    }

    :host-context(.dark) .toast-close {
      color: rgb(148, 163, 184);
    }

    :host-context(.dark) .toast-close:hover {
      background-color: rgba(255, 255, 255, 0.1);
      color: rgb(226, 232, 240);
    }
  `]
})
export class ToastComponent {
  private notificationService = inject(NotificationService);
  notifications = this.notificationService.getNotifications();

  getIcon(type: string): string {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'warning':
        return '⚠';
      case 'info':
        return 'ℹ';
      default:
        return '';
    }
  }

  dismiss(id: string): void {
    this.notificationService.dismiss(id);
  }
}