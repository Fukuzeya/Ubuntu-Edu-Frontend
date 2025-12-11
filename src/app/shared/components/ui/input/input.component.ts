import { Component, Input, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search' | 'date' | 'time';
type InputSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './input.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true
    }
  ]
})
export class InputComponent implements ControlValueAccessor {
  @Input() type: InputType = 'text';
  @Input() label?: string;
  @Input() placeholder = '';
  @Input() required = false;
  @Input() disabled = false;
  @Input() readonly = false;
  @Input() error?: string;
  @Input() success?: string;
  @Input() help?: string;
  @Input() size: InputSize = 'md';
  @Input() iconLeft?: string;
  @Input() iconRight?: string;

  value = '';
  onChange: any = () => {};
  onTouched: any = () => {};

  get inputClasses(): string {
    const classes = ['form-input'];
    
    if (this.size === 'sm') classes.push('form-input-sm');
    if (this.size === 'lg') classes.push('form-input-lg');
    if (this.error) classes.push('error');
    if (this.success) classes.push('success');
    
    return classes.join(' ');
  }

  get wrapperClasses(): string {
    const classes = [];
    
    if (this.iconLeft || this.iconRight) {
      classes.push('input-with-icon');
    }
    if (this.iconLeft) classes.push('has-icon-left');
    if (this.iconRight) classes.push('has-icon-right');
    
    return classes.join(' ');
  }

  writeValue(value: any): void {
    this.value = value || '';
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onInputChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.value = input.value;
    this.onChange(this.value);
  }

  onBlur(): void {
    this.onTouched();
  }
}