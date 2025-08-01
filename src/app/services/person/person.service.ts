import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { PersonResponse } from '../../interfaces/response/personResponse-interface';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { PersonRequest } from '../../interfaces/request/personRequest-interface';

@Injectable({
  providedIn: 'root'
})
export class PersonService {
  private http = inject(HttpClient);

  personas = signal<PersonResponse[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  private readonly baseUrl = '/api/persons';

  private handleHttpError(error: any) {
    let message = error.error?.message || 'Ocurrió un error inesperado.';

    switch (error.status) {
      case 0: message = 'No se pudo conectar con el servidor.'; break;
      case 400: message = 'Solicitud inválida. Verifique los datos ingresados.'; break;
      case 404: message = 'La persona no fue encontrada.'; break;
      case 409: message = 'Ya existe una persona con ese documento.'; break;
      case 500: message = 'Error interno del servidor.'; break;
    }

    this.error.set(message);
    return throwError(() => new Error(message));
  }

  getPersonas(): Observable<PersonResponse[]> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.get<PersonResponse[]>(this.baseUrl).pipe(
      tap(data => {
        this.personas.set(data);
        this.loading.set(false);
      }),
      catchError(err => {
        this.loading.set(false);
        return this.handleHttpError(err);
      })
    );
  }

  searchPersonas(name: string, cities: string[]): Observable<PersonResponse[]> {
    this.loading.set(true);
    this.error.set(null);

    let params = new HttpParams();
    if (name) params = params.append('name', name);
    if (cities?.length) {
      cities.forEach(c => params = params.append('city', c));
    }

    return this.http.get<PersonResponse[]>(`${this.baseUrl}/search`, { params }).pipe(
      tap(data => {
        this.personas.set(data);
        this.loading.set(false);
      }),
      catchError(err => {
        this.loading.set(false);
        return this.handleHttpError(err);
      })
    );
  }

  createPersona(persona: PersonRequest): Observable<PersonResponse> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.post<PersonResponse>(this.baseUrl, persona).pipe(
      tap(() => this.loading.set(false)),
      catchError(err => {
        this.loading.set(false);
        return this.handleHttpError(err);
      })
    );
  }

  deletePersona(id: number): Observable<void> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      tap(() => this.loading.set(false)),
      catchError(err => {
        this.loading.set(false);
        return this.handleHttpError(err);
      })
    );
  }
}