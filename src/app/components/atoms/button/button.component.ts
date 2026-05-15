import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
})

export class ButtonComponent {
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() variant: 'primary' | 'success' | 'danger' | 'danger-text' | 'text' | 'icon' = 'primary';
  @Input() disabled = false;
  @Output() onClick = new EventEmitter<Event>();
  get buttonClass(): string {
    return `btn btn--${this.variant}`;
  }
}
