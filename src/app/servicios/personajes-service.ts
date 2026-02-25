import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PersonajesService {

  private apiESDLA = environment.apiESDLA;

  constructor(private http: HttpClient) {}

  obtenerPersonajes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiESDLA}listaPersonajes`);
  }

  obtenerPersonaje(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiESDLA}obtenerPersonaje/${id}`);
  }

  actualizarPersonaje(id: number, personaje: any): Observable<any> {
    return this.http.put<any>(`${this.apiESDLA}actualizarPersonaje/${id}`, personaje);
  }

  bajaLogica(id: number): Observable<any> {
    return this.http.put<any>(`${this.apiESDLA}bajaLogica/${id}`, {});
  }

  bajaFisica(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiESDLA}bajaFisica/${id}`);
  }

  reactivar(id: number): Observable<any> {
    return this.http.put<any>(`${this.apiESDLA}reactivar/${id}`, {});
  }
}