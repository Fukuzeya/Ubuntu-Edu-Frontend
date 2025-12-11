import { Component, Input, Output, EventEmitter, ContentChild, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  type?: 'text' | 'number' | 'date' | 'badge' | 'custom';
  align?: 'left' | 'center' | 'right';
}

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="table-container">
      <table class="table" [class.table-striped]="striped">
        <!-- Header -->
        <thead>
          <tr>
            @for (column of columns; track column.key) {
              <th
                [class.sortable]="column.sortable"
                [class]="'text-' + (column.align || 'left')"
                [class.sort-asc]="sortColumn === column.key && sortDirection === 'asc'"
                [class.sort-desc]="sortColumn === column.key && sortDirection === 'desc'"
                (click)="column.sortable ? onSort(column.key) : null"
              >
                {{ column.label }}
              </th>
            }
            @if (hasActions) {
              <th class="text-right">Actions</th>
            }
          </tr>
        </thead>

        <!-- Body -->
        <tbody>
          @if (loading) {
            <tr>
              <td [attr.colspan]="columns.length + (hasActions ? 1 : 0)" class="text-center py-8">
                <div class="flex justify-center">
                  <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                </div>
              </td>
            </tr>
          } @else if (data.length === 0) {
            <tr>
              <td [attr.colspan]="columns.length + (hasActions ? 1 : 0)" class="text-center py-8">
                <div class="text-neutral-500">
                  <ng-content select="[empty]"></ng-content>
                </div>
              </td>
            </tr>
          } @else {
            @for (row of data; track trackByFn ? trackByFn($index, row) : $index) {
              <tr (click)="onRowClick(row)" [class.cursor-pointer]="clickable">
                @for (column of columns; track column.key) {
                  <td [class]="'text-' + (column.align || 'left')">
                    <ng-content *ngTemplateOutlet="cellTemplate || defaultCell; context: { $implicit: row, column: column }"></ng-content>
                  </td>
                }
                @if (hasActions) {
                  <td class="actions-cell">
                    <ng-content select="[actions]"></ng-content>
                  </td>
                }
              </tr>
            }
          }
        </tbody>
      </table>
    </div>

    <!-- Default cell template -->
    <ng-template #defaultCell let-row let-column="column">
      {{ row[column.key] }}
    </ng-template>
  `
})
export class TableComponent {
  @Input() columns: TableColumn[] = [];
  @Input() data: any[] = [];
  @Input() loading = false;
  @Input() striped = false;
  @Input() clickable = false;
  @Input() hasActions = false;
  @Input() sortColumn: string | null = null;
  @Input() sortDirection: 'asc' | 'desc' = 'asc';
  @Input() trackByFn?: (index: number, item: any) => any;
  
  @Output() rowClick = new EventEmitter<any>();
  @Output() sort = new EventEmitter<{ column: string; direction: 'asc' | 'desc' }>();

  @ContentChild('cellTemplate') cellTemplate?: TemplateRef<any>;

  onSort(column: string): void {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
    this.sort.emit({ column, direction: this.sortDirection });
  }

  onRowClick(row: any): void {
    if (this.clickable) {
      this.rowClick.emit(row);
    }
  }
}