import { Injectable, signal } from '@angular/core';

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
  duration?: number;
  action?: {
    label: string;
    handler: () => void;
  };
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notifications = signal<Notification[]>([]);
  private defaultDuration = 5000;

  /**
   * Get all notifications
   */
  getNotifications = this.notifications.asReadonly();

  /**
   * Show a notification
   */
  show(notification: Omit<Notification, 'id'>): void {
    const id = this.generateId();
    const duration = notification.duration ?? this.defaultDuration;

    const newNotification: Notification = {
      ...notification,
      id
    };

    console.log('NotificationService: Adding notification', newNotification); // Debug log

    this.notifications.update(current => [...current, newNotification]);

    console.log('NotificationService: Current notifications', this.notifications()); // Debug log

    // Auto dismiss after duration
    if (duration > 0) {
      setTimeout(() => {
        this.dismiss(id);
      }, duration);
    }
  }

  /**
   * Show success notification
   */
  success(message: string, title?: string, duration?: number): void {
    console.log('NotificationService: Success called', message, title); // Debug log
    this.show({
      type: 'success',
      title: title || 'Success',
      message,
      duration
    });
  }

  /**
   * Show error notification
   */
  error(message: string, title?: string, duration?: number): void {
    console.log('NotificationService: Error called', message, title); // Debug log
    this.show({
      type: 'error',
      title: title || 'Error',
      message,
      duration: duration || 7000 // Errors stay longer by default
    });
  }

  /**
   * Show warning notification
   */
  warning(message: string, title?: string, duration?: number): void {
    console.log('NotificationService: Warning called', message, title); // Debug log
    this.show({
      type: 'warning',
      title: title || 'Warning',
      message,
      duration
    });
  }

  /**
   * Show info notification
   */
  info(message: string, title?: string, duration?: number): void {
    console.log('NotificationService: Info called', message, title); // Debug log
    this.show({
      type: 'info',
      title: title || 'Info',
      message,
      duration
    });
  }

  /**
   * Dismiss notification
   */
  dismiss(id: string): void {
    console.log('NotificationService: Dismissing notification', id); // Debug log
    this.notifications.update(current => 
      current.filter(notification => notification.id !== id)
    );
  }

  /**
   * Dismiss all notifications
   */
  dismissAll(): void {
    console.log('NotificationService: Dismissing all notifications'); // Debug log
    this.notifications.set([]);
  }

  /**
   * Generate unique ID
   */
  private generateId(): string {
    return `notification-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}