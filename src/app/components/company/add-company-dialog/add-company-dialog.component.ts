import { Component, inject, input, output, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { MultiSelectModule } from 'primeng/multiselect';

import { CompanyRequest } from '../../../interfaces/request/companyRequest-interface';
import { PersonService } from '../../../services/person/person.service';
import { PersonResponse } from '../../../interfaces/response/personResponse-interface';

@Component({
  selector: 'app-add-company-dialog',
  standalone: true,
  imports: [
    DialogModule,
    ButtonModule,
    InputTextModule,
    ReactiveFormsModule,
    MultiSelectModule,
  ],
  templateUrl: './add-company-dialog.component.html',
})
export class AddCompanyDialogComponent implements OnInit {
  visible = input(false);
  close = output<void>();
  companyAdded = output<CompanyRequest>();

  fb = new FormBuilder();
  personService = inject(PersonService);

  contacts: PersonResponse[] = [];

  companyForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    industry: ['', [Validators.required, Validators.minLength(3)]],
    contactPersonIds: [[]],
  });

  ngOnInit(): void {
    this.loadContacts();
  }

  loadContacts() {
    this.personService.getPersonas().subscribe({
      next: (res) => {
        this.contacts = res || [];
      },
      error: (err) => console.error('Error cargando contactos', err),
    });
  }

  saveCompany() {
    if (this.companyForm.invalid) {
      this.companyForm.markAllAsTouched();
      return;
    }
    const payload = this.companyForm.value as CompanyRequest;
    this.companyAdded.emit(payload);
  }

  closeDialog() {
    this.close.emit();
  }
}
