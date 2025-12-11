import { Component, Input, Output, EventEmitter, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '@shared/components/ui/button/button.component';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <div class="flex items-center justify-between px-4 py-3 border-t border-neutral-200">
      <!-- Mobile View -->
      <div class="flex sm:hidden w-full justify-between">
        <app-button
          variant="outline"
          size="sm"
          [disabled]="currentPage === 1"
          (clicked)="onPageChange(currentPage - 1)"
        >
          Previous
        </app-button>
        <span class="text-sm text-neutral-700">
          Page {{ currentPage }} of {{ totalPages }}
        </span>
        <app-button
          variant="outline"
          size="sm"
          [disabled]="currentPage === totalPages"
          (clicked)="onPageChange(currentPage + 1)"
        >
          Next
        </app-button>
      </div>

      <!-- Desktop View -->
      <div class="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
        <div>
          <p class="text-sm text-neutral-700">
            Showing
            <span class="font-medium">{{ startItem }}</span>
            to
            <span class="font-medium">{{ endItem }}</span>
            of
            <span class="font-medium">{{ total }}</span>
            results
          </p>
        </div>
        <div class="flex gap-2">
          <!-- First Page -->
          @if (currentPage > 2) {
            <button
              (click)="onPageChange(1)"
              class="px-3 py-2 text-sm font-medium text-neutral-700 bg-white border border-neutral-300 rounded-md hover:bg-neutral-50"
            >
              1
            </button>
            @if (currentPage > 3) {
              <span class="px-3 py-2 text-sm text-neutral-500">...</span>
            }
          }

          <!-- Previous -->
          <app-button
            variant="outline"
            size="sm"
            [disabled]="currentPage === 1"
            (clicked)="onPageChange(currentPage - 1)"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M10 13L5 8l5-5"/>
            </svg>
          </app-button>

          <!-- Page Numbers -->
          @for (page of visiblePages(); track page) {
            <button
              (click)="onPageChange(page)"
              [class]="page === currentPage 
                ? 'px-3 py-2 text-sm font-medium text-white bg-primary-600 border border-primary-600 rounded-md'
                : 'px-3 py-2 text-sm font-medium text-neutral-700 bg-white border border-neutral-300 rounded-md hover:bg-neutral-50'"
            >
              {{ page }}
            </button>
          }

          <!-- Next -->
          <app-button
            variant="outline"
            size="sm"
            [disabled]="currentPage === totalPages"
            (clicked)="onPageChange(currentPage + 1)"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M6 13l5-5-5-5"/>
            </svg>
          </app-button>

          <!-- Last Page -->
          @if (currentPage < totalPages - 1) {
            @if (currentPage < totalPages - 2) {
              <span class="px-3 py-2 text-sm text-neutral-500">...</span>
            }
            <button
              (click)="onPageChange(totalPages)"
              class="px-3 py-2 text-sm font-medium text-neutral-700 bg-white border border-neutral-300 rounded-md hover:bg-neutral-50"
            >
              {{ totalPages }}
            </button>
          }
        </div>
      </div>
    </div>
  `
})
export class PaginationComponent {
  @Input() currentPage = 1;
  @Input() totalPages = 1;
  @Input() total = 0;
  @Input() pageSize = 50;
  
  @Output() pageChange = new EventEmitter<number>();

  visiblePages = computed(() => {
    const pages: number[] = [];
    const current = this.currentPage;
    const total = this.totalPages;

    // Show current page and 1 page on each side
    for (let i = Math.max(1, current - 1); i <= Math.min(total, current + 1); i++) {
      pages.push(i);
    }

    return pages;
  });

  get startItem(): number {
    return (this.currentPage - 1) * this.pageSize + 1;
  }

  get endItem(): number {
    return Math.min(this.currentPage * this.pageSize, this.total);
  }

  onPageChange(page: number): void {
    if (page >= 1 && page <= this.totalPages && page !== this.currentPage) {
      this.pageChange.emit(page);
    }
  }
}