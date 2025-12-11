import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="relative">
      <input
        type="search"
        [placeholder]="placeholder"
        [(ngModel)]="searchValue"
        (input)="onSearch($event)"
        class="form-input pl-10"
      />
      <svg 
        class="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" 
        width="20" 
        height="20" 
        viewBox="0 0 20 20" 
        fill="none" 
        stroke="currentColor" 
        stroke-width="2"
      >
        <circle cx="8.5" cy="8.5" r="5.5"/>
        <path d="M13 13l4 4"/>
      </svg>
      @if (searchValue) {
        <button
          type="button"
          class="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
          (click)="clear()"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 0a8 8 0 100 16A8 8 0 008 0zM5.354 4.646a.5.5 0 11.707.708L8 7.293l1.939-1.939a.5.5 0 11.707.708L8.707 8l1.939 1.939a.5.5 0 11-.707.707L8 8.707l-1.939 1.939a.5.5 0 11-.707-.707L7.293 8 5.354 6.061a.5.5 0 010-.707z"/>
          </svg>
        </button>
      }
    </div>
  `
})
export class SearchBarComponent {
  @Input() placeholder = 'Search...';
  @Input() debounce = 300;
  
  @Output() search = new EventEmitter<string>();

  searchValue = '';
  private debounceTimer: any;

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }

    this.debounceTimer = setTimeout(() => {
      this.search.emit(value);
    }, this.debounce);
  }

  clear(): void {
    this.searchValue = '';
    this.search.emit('');
  }
}