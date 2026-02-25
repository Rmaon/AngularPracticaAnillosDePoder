import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment'; 
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PaisesService {
  
  constructor(private http: HttpClient) {}

    private baseUrl = environment.baseUrl;

    getAllCountries() {
        return this.http.get(`${this.baseUrl}/all?fields=name,capitl`);
    }

    getAllCountriesAny(): Observable<any[]> {
      return this.http.get<any[]>(`${this.baseUrl}/all?fields=name,capitl`);
    }

    ngOnInit(): void {
    cargarPersonajes() 
  }
}

  function cargarPersonajes(this: any) {
  this.personajesService.obtenerPersonajes().subscribe({
    next: (data: any) => {
      this.personajes = data;
    }, error: (error: any) => {
      this.error = 'SE HA PRODUCIDO UN ERROR AL CARGAR LOS PERSONAJES';
    }
  })

}
