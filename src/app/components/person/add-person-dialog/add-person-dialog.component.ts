import { CommonModule } from '@angular/common';
import { Component, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { PersonRequest } from '../../../interfaces/request/personRequest-interface';

@Component({
  selector: 'app-add-person-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DialogModule,
    InputTextModule,
    ButtonModule,
  ],
  templateUrl: './add-person-dialog.component.html',
})
export class AddPersonDialogComponent {
  visible = input(false);
  close = output<void>();
  personAdded = output<PersonRequest>();

  private fb = inject(FormBuilder);

  personaForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    city: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.minLength(7)]],
  });

  save(): void {
    if (this.personaForm.invalid) {
      this.personaForm.markAllAsTouched();
      return;
    }

    this.personAdded.emit(this.personaForm.value as PersonRequest);
    this.personaForm.reset();
  }

  onClose(): void {
    this.close.emit();
    this.personaForm.reset();
  }
}
