import { CommonModule } from '@angular/common';
import { Contact, ContactFormMode } from '../../../models/contact.model';
import { FormFieldComponent } from '../../molecules/form-field/form-field.component';
import { PhoneInputComponent } from '../../molecules/phone-input/phone-input.component';
import { ButtonComponent } from '../../atoms/button/button.component';
import { InputComponent } from '../../atoms/input/input.component';
import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  OnChanges,
  SimpleChanges,
  inject,
} from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  FormArray,
  FormControl,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';


@Component({
  selector: 'app-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormFieldComponent,
    PhoneInputComponent,
    ButtonComponent,
    InputComponent,
  ],
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss'],

})
export class FormComponent implements OnInit, OnChanges {
  @Input() contact: Contact | null = null;
  @Input() mode: ContactFormMode = 'create';
  @Output() saved = new EventEmitter<Partial<Contact>>();
  @Output() cancelled = new EventEmitter<void>();

  private fb = inject(FormBuilder);
  form!: FormGroup;

  get phones(): FormArray<FormControl<string | null>> {
    return this.form.get('phones') as FormArray<FormControl<string | null>>;
  }

  get title(): string {
    return this.mode === 'create' ? 'Nuevo Contacto' : 'Editar Contacto';
  }

  ngOnInit(): void {
    this.buildForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.form) return;

    if (changes['contact']) {
      if (this.contact) {
        this.patchForm();
      } else {
        this.resetForm();
      }
    }

    if (changes['mode'] && changes['mode'].currentValue === 'create' && !changes['contact']) {
      this.resetForm();
    }
  }

  private buildForm(): void {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      lastname: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phones: this.fb.array([]),
    });

    if (this.contact) {
      this.patchForm();
    } else {
      this.addPhone();
    }
  }

  private resetForm(): void {
    this.form.reset({
      name: '',
      lastname: '',
      email: '',
    });

    while (this.phones.length) {
      this.phones.removeAt(0);
    }

    this.addPhone();
  }

  private patchForm(): void {
    this.form.patchValue({
      name: this.contact!.name,
      lastname: this.contact!.lastname,
      email: this.contact!.email,
    });

    while (this.phones.length) {
      this.phones.removeAt(0);
    }
    const phones = this.contact!.phones ?? [];
    phones.forEach((p) => this.phones.push(this.phoneControl(p)));

    if (phones.length === 0) {
      this.addPhone();
    }
  }

  private phoneControl(value = ''): FormControl<string | null> {
    return this.fb.control<string | null>(value, [
      Validators.required,
      Validators.pattern(/^\+?[\d\s\-().]{6,20}$/),
    ]);
  }

  getPhoneControl(index: number): FormControl<string | null> {
    return this.phones.at(index) as FormControl<string | null>;
  }

  addPhone(): void {
    this.phones.push(this.phoneControl());
  }

  removePhone(index: number): void {
    if (this.phones.length > 1) {
      this.phones.removeAt(index);
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const payload: Partial<Contact> = {
      name: raw.name.trim(),
      lastname: raw.lastname.trim(),
      email: raw.email.trim().toLowerCase(),
      phones: (raw.phones as string[])
        .map((p: string) => p.trim())
        .filter((p: string) => p.length > 0),
    };

    this.saved.emit(payload);
  }

  cancel(): void {
    this.cancelled.emit();
  }

  fieldError(field: string): string | null {
    const ctrl = this.form.get(field);
    if (!ctrl || !ctrl.invalid || !ctrl.touched) return null;
    if (ctrl.errors?.['required']) return 'Este campo es obligatorio.';
    if (ctrl.errors?.['minlength'])
      return `Mínimo ${ctrl.errors['minlength'].requiredLength} caracteres.`;
    if (ctrl.errors?.['email']) return 'Ingresa un correo válido.';
    return 'Valor inválido.';
  }

  phoneError(index: number): string | null {
    const ctrl = this.phones.at(index);
    if (!ctrl || !ctrl.invalid || !ctrl.touched) return null;
    if (ctrl.errors?.['required']) return 'Ingresa un teléfono.';
    if (ctrl.errors?.['pattern']) return 'Formato de teléfono inválido.';
    return null;
  }
}
