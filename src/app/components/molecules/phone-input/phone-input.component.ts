import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FormFieldComponent } from '../form-field/form-field.component';
import { InputComponent } from '../../atoms/input/input.component';
import { ButtonComponent } from '../../atoms/button/button.component';

@Component({
  selector: 'app-phone-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormFieldComponent, InputComponent, ButtonComponent],
  templateUrl: './phone-input.component.html',
  styleUrls: ['./phone-input.component.scss'],
})

export class PhoneInputComponent {
  @Input() label = 'Celular';
  @Input() placeholder = '+57 300 123 4567';
  @Input() control!: FormControl;
  @Input() canRemove = false;
  @Input() hasError = false;
  @Input() errorMessage = '';
  @Output() remove = new EventEmitter<void>();
}
