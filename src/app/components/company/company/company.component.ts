import { CommonModule } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { AddCompanyDialogComponent } from '../add-company-dialog/add-company-dialog.component';
import { CompanyService } from '../../../services/company/company.service';
import { CompanyRequest } from '../../../interfaces/request/companyRequest-interface';
import { CompanyResponse } from '../../../interfaces/response/companyResponse-interface';

@Component({
  selector: 'app-company',
  providers: [MessageService],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    InputTextModule,
    ButtonModule,
    DialogModule,
    TableModule,
    ToastModule,
    AddCompanyDialogComponent,
  ],
  templateUrl: './company.component.html',
  styleUrl: './company.component.css',
})
export default class CompanyComponent {
  private readonly companyService = inject(CompanyService);
  private readonly messageService = inject(MessageService);

  companies = signal<CompanyResponse[]>([]);
  searchTerm = signal('');
  isModalOpen = signal(false);

  constructor() {
    this.loadCompanies();

    effect(() => {
      const term = this.searchTerm();
      if (!term) {
        this.loadCompanies();
      } else {
        this.companyService.searchCompanies(term).subscribe((res) => {
          this.companies.set(res);
        });
      }
    });
  }

  private loadCompanies(): void {
    this.companyService.getCompanies().subscribe((companies) => {
      this.companies.set(companies);
    });
  }

  onSearch(value: string): void {
    this.searchTerm.set(value.trim());
  }

  openModal(): void {
    this.isModalOpen.set(true);
  }

  closeModal(): void {
    this.isModalOpen.set(false);
  }

  addCompany(company: CompanyRequest): void {
    if (!company) return;
    this.companyService.createCompany(company).subscribe(() => {
      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Empresa creada',
      });
      this.isModalOpen.set(false);
      this.loadCompanies();
    });
  }

  deleteCompany(id: number): void {
    if (!confirm('¿Seguro que quieres eliminar esta empresa?')) return;
    this.companyService.deleteCompany(id).subscribe(() => {
      this.messageService.add({
        severity: 'success',
        summary: 'Eliminado',
        detail: 'Empresa eliminada',
      });
      this.loadCompanies();
    });
  }
}
