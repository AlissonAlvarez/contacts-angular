import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './form-field.component.html',
  styleUrls: ['./form-field.component.scss'],
})

export class FormFieldComponent {
  @Input() label = '';
  @Input() hint = '';
  @Input() errorMessage = '';
  @Input() hasError = false;
  @Input() required = false;
}
