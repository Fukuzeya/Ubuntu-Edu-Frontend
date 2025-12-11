import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.component.html'
})
export class CardComponent {
  @Input() hoverable = false;
  @Input() bordered = false;
  @Input() flat = false;
  @Input() compact = false;

  get classes(): string {
    const classes = ['card'];
    
    if (this.hoverable) classes.push('card-hoverable');
    if (this.bordered) classes.push('card-bordered');
    if (this.flat) classes.push('card-flat');
    if (this.compact) classes.push('card-compact');
    
    return classes.join(' ');
  }
}