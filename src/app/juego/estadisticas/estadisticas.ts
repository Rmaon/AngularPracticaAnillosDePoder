import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { DividerModule } from 'primeng/divider';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';
import { JuegoService, PartidaLocal } from '../../servicios/juego-service';

@Component({
  selector: 'app-estadisticas',
  imports: [CommonModule, ButtonModule, CardModule, TableModule, TagModule, DividerModule, ConfirmDialogModule],
  providers: [ConfirmationService],
  templateUrl: './estadisticas.html',
  styleUrl: './estadisticas.css',
})
export class EstadisticasComponent implements OnInit {
  historial: PartidaLocal[] = [];

  constructor(
    private juegoService: JuegoService,
    private confirmationService: ConfirmationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.historial = this.juegoService.obtenerHistorial().reverse();
  }

  get totalPartidas() { return this.historial.length; }
  get victorias()     { return this.historial.filter(p => p.resultado === 'victoria').length; }
  get derrotas()      { return this.historial.filter(p => p.resultado === 'derrota').length; }

  get porcentajeVictorias(): number {
    if (!this.totalPartidas) return 0;
    return Math.round((this.victorias / this.totalPartidas) * 100);
  }

  get mediaCorrectas(): number {
    if (!this.totalPartidas) return 0;
    return Math.round((this.historial.reduce((a, p) => a + p.correctas, 0) / this.totalPartidas) * 10) / 10;
  }

  get mejorRacha(): number {
    if (!this.historial.length) return 0;
    return Math.max(...this.historial.map(p => p.correctas));
  }

  get donutVictoriasOffset(): number {
    const c = 439.82;
    return this.totalPartidas ? c * (1 - this.victorias / this.totalPartidas) : c;
  }

  get donutDerrotasOffset(): number {
    const c = 439.82;
    return this.totalPartidas ? c * (this.victorias / this.totalPartidas) : 0;
  }

  getSeverityResultado(r: string): 'success' | 'danger' {
    return r === 'victoria' ? 'success' : 'danger';
  }

  getLabelResultado(r: string): string {
    return r === 'victoria' ? 'Victoria' : 'Derrota';
  }

  confirmarLimpiar(event: Event): void {
    this.confirmationService.confirm({
      target: event.target as EventTarget,
      message: '¿Deseas borrar todo el historial? Esta acción no se puede deshacer.',
      header: 'Limpiar historial',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, borrar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.juegoService.limpiarHistorial();
        this.historial = [];
      },
    });
  }

  volverAlJuego(): void { this.router.navigate(['/juego']); }

  formatearFecha(fechaIso: string): string {
    return new Date(fechaIso).toLocaleString('es-ES', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  }
}