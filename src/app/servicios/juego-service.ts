import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface JuegoDTO {
  id: number;
  pregunta: string;
  respuesta1: string;
  respuesta2: string;
  respuesta3: string;
  respuesta4: string;
}

export interface PartidaDTO {
  id: number;
  fechaInicio: string;
  fechaFin: string | null;
  numeroCorrectas: number;
  finPartida: boolean;
}

export interface PartidaLocal {
  id: number;
  fecha: string;
  resultado: 'victoria' | 'derrota';
  correctas: number;
  totalPreguntas: number;
}

@Injectable({
  providedIn: 'root',
})
export class JuegoService {
  private apiESDLA = environment.apiESDLA;

  constructor(private http: HttpClient) {}

  empezarPartida(): Observable<PartidaDTO> {
    return this.http.get<PartidaDTO>(`${this.apiESDLA}empezarPartida/`);
  }

  obtenerPregunta(id: number): Observable<JuegoDTO> {
    return this.http.get<JuegoDTO>(`${this.apiESDLA}obtenerPregunta/${id}`);
  }

  comprobarRespuesta(idPregunta: number, respuestaUsuario: number): Observable<boolean> {
    return this.http.get<boolean>(
      `${this.apiESDLA}respuesta/${idPregunta}/`,
      { params: new HttpParams().set('respuestaUsuario', respuestaUsuario) }
    );
  }

  marcarCorrecta(idPartida: number): Observable<PartidaDTO> {
    return this.http.put<PartidaDTO>(`${this.apiESDLA}correcta/${idPartida}/`, {});
  }

  finalizarPartida(idPartida: number): Observable<PartidaDTO> {
    return this.http.put<PartidaDTO>(`${this.apiESDLA}finalizar/${idPartida}/`, {});
  }

  private STORAGE_KEY = 'esdla_partidas';

  guardarPartidaLocal(partida: PartidaLocal): void {
    const historial = this.obtenerHistorial();
    historial.push(partida);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(historial));
  }

  obtenerHistorial(): PartidaLocal[] {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  }

  limpiarHistorial(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }
}