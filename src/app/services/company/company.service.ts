import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { CompanyRequest } from '../../interfaces/request/companyRequest-interface';
import { CompanyResponse } from '../../interfaces/response/companyResponse-interface';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {
  private http = inject(HttpClient);

  companies = signal<CompanyResponse[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  private readonly baseUrl = '/api/companies';

  private handleHttpError(error: any) {
    let message = error.error?.message || 'Ocurrió un error inesperado.';

    switch (error.status) {
      case 0: message = 'No se pudo conectar con el servidor.'; break;
      case 400: message = 'Solicitud inválida. Verifique los datos ingresados.'; break;
      case 404: message = 'La empresa no fue encontrada.'; break;
      case 409: message = 'Ya existe una empresa con ese nombre.'; break;
      case 500: message = 'Error interno del servidor.'; break;
    }

    this.error.set(message);
    return throwError(() => new Error(message));
  }

  getCompanies(): Observable<CompanyResponse[]> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.get<CompanyResponse[]>(this.baseUrl).pipe(
      catchError(err => {
        this.loading.set(false);
        return this.handleHttpError(err);
      })
    );
  }

  searchCompanies(name: string): Observable<CompanyResponse[]> {
    this.loading.set(true);
    this.error.set(null);

    let params = new HttpParams();
    if (name) params = params.append('name', name);

    return this.http.get<CompanyResponse[]>(`${this.baseUrl}/search`, { params }).pipe(
      catchError(err => {
        this.loading.set(false);
        return this.handleHttpError(err);
      })
    );
  }

  createCompany(company: CompanyRequest): Observable<CompanyResponse> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.post<CompanyResponse>(this.baseUrl, company).pipe(
      catchError(err => {
        this.loading.set(false);
        return this.handleHttpError(err);
      })
    );
  }

  deleteCompany(id: number): Observable<void> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      catchError(err => {
        this.loading.set(false);
        return this.handleHttpError(err);
      })
    );
  }
}