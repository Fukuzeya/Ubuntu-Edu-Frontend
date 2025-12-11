import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '@shared/components/ui/button/button.component';

export interface FilterOption {
  label: string;
  value: string;
}

export interface Filter {
  key: string;
  label: string;
  type: 'select' | 'multiselect' | 'date' | 'range';
  options?: FilterOption[];
  value?: any;
}

@Component({
  selector: 'app-filter-panel',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent],
  template: `
    <div class="bg-white rounded-lg border border-neutral-200 p-4">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-sm font-semibold text-neutral-900">Filters</h3>
        @if (hasActiveFilters()) {
          <button
            type="button"
            class="text-sm text-primary-600 hover:text-primary-700 font-medium"
            (click)="clearAll()"
          >
            Clear All
          </button>
        }
      </div>

      <div class="space-y-4">
        @for (filter of filters; track filter.key) {
          <div>
            <label class="block text-sm font-medium text-neutral-700 mb-1">
              {{ filter.label }}
            </label>
            
            @if (filter.type === 'select') {
              <select
                [(ngModel)]="filter.value"
                (change)="onFilterChange()"
                class="form-select w-full"
              >
                <option value="">All</option>
                @for (option of filter.options; track option.value) {
                  <option [value]="option.value">{{ option.label }}</option>
                }
              </select>
            }
            
            @if (filter.type === 'date') {
              <input
                type="date"
                [(ngModel)]="filter.value"
                (change)="onFilterChange()"
                class="form-input w-full"
              />
            }
          </div>
        }
      </div>

      @if (showApplyButton) {
        <div class="mt-4 pt-4 border-t border-neutral-200">
          <app-button
            variant="primary"
            size="sm"
            [fullWidth]="true"
            (clicked)="apply()"
          >
            Apply Filters
          </app-button>
        </div>
      }
    </div>
  `
})
export class FilterPanelComponent {
  @Input() filters: Filter[] = [];
  @Input() showApplyButton = false;
  
  @Output() filterChange = new EventEmitter<Record<string, any>>();

  hasActiveFilters(): boolean {
    return this.filters.some(f => f.value !== undefined && f.value !== '');
  }

  onFilterChange(): void {
    if (!this.showApplyButton) {
      this.emitFilters();
    }
  }

  apply(): void {
    this.emitFilters();
  }

  clearAll(): void {
    this.filters.forEach(f => f.value = undefined);
    this.emitFilters();
  }

  private emitFilters(): void {
    const activeFilters: Record<string, any> = {};
    this.filters.forEach(f => {
      if (f.value !== undefined && f.value !== '') {
        activeFilters[f.key] = f.value;
      }
    });
    this.filterChange.emit(activeFilters);
  }
}