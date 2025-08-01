import { CommonModule } from '@angular/common';
import { Component, effect, inject, signal, computed } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PersonService } from '../../../services/person/person.service';
import { PersonRequest } from '../../../interfaces/request/personRequest-interface';
import { MultiSelectModule } from 'primeng/multiselect';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { ScrollPanelModule } from 'primeng/scrollpanel';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { TableModule } from 'primeng/table';
import { AddPersonDialogComponent } from '../add-person-dialog/add-person-dialog.component';
import { PersonResponse } from '../../../interfaces/response/personResponse-interface';

@Component({
  selector: 'app-person',
  providers: [MessageService],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MultiSelectModule,
    InputTextModule,
    ButtonModule,
    DialogModule,
    TableModule,
    ScrollPanelModule,
    ToastModule,
    AddPersonDialogComponent,
  ],
  templateUrl: './person.component.html',
  styleUrl: './person.component.css',
})
export default class PersonComponent {
  private readonly personService = inject(PersonService);
  private readonly messageService = inject(MessageService);

  personas = signal<PersonResponse[]>([]);
  cityOptions = signal<{ label: string; value: string }[]>([]);
  searchTerm = signal('');
  selectedCities = signal<string[]>([]);
  isModalOpen = signal(false);

  constructor() {
  effect(() => {
    const term = this.searchTerm();
    const cities = this.selectedCities();

    if (!term && cities.length === 0) {
      this.loadPersonas();
    } else {
      this.personService
        .searchPersonas(term, cities)
        .subscribe((res) => this.personas.set(res));
    }
  });
  }
  
  private loadPersonas(): void {
    this.personService.getPersonas().subscribe((personas) => {
      this.personas.set(personas);
      const cities = [
        ...new Set(personas.map((p) => p.city).filter(Boolean)),
      ].map((city) => ({ label: city!, value: city! }));
      this.cityOptions.set(cities);
    });
  }

  onSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value.trim());
  }

  onFilterCities(cities: string[]): void {
    this.selectedCities.set(cities);
  }

  openModal(): void {
    this.isModalOpen.set(true);
  }

  closeModal(): void {
    this.isModalOpen.set(false);
  }

  addPerson(person: PersonRequest): void {
    if (!person) return;
    this.personService.createPersona(person).subscribe(() => {
      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Persona creada',
      });
      this.isModalOpen.set(false);
      this.loadPersonas();
    });
  }

  deletePersona(id: number): void {
    if (!confirm('¿Seguro que quieres eliminar esta persona?')) return;
    this.personService.deletePersona(id).subscribe(() => {
      this.messageService.add({
        severity: 'success',
        summary: 'Eliminado',
        detail: 'Persona eliminada',
      });
      this.loadPersonas();
    });
  }
}
