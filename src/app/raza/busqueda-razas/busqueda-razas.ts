import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Razas } from '../../clases/razas';
import { Raza } from '../../interfaces/raza';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { ProgressBarModule } from 'primeng/progressbar';
import { BadgeModule } from 'primeng/badge';

@Component({
  selector: 'app-busqueda-razas',
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    InputTextModule,
    TableModule,
    TagModule,
    ButtonModule,
    IconFieldModule,
    InputIconModule,
    ProgressBarModule,
    BadgeModule
  ],
  templateUrl: './busqueda-razas.html',
  styleUrl: './busqueda-razas.css',
})
export class BusquedaRazas implements OnInit {
  razasService = Razas.obtenerInstancia();
  razasFiltradas: Raza[] = [];
  
  // Filtros
  filtroNombre: string = '';
  filtroRegion: string = '';
  filtroLongevidad: string = '';
  filtroDescripcion: string = '';

  ngOnInit() {
    this.razasFiltradas = [...this.razasService.razas];
  }

  aplicarFiltros() {
    this.razasFiltradas = this.razasService.razas.filter(raza => {
      const cumpleNombre = !this.filtroNombre || 
        raza.nombre.toLowerCase().includes(this.filtroNombre.toLowerCase());
      
      const cumpleRegion = !this.filtroRegion || 
        raza.regionPrincipal.toLowerCase().includes(this.filtroRegion.toLowerCase());
      
      const cumpleLongevidad = !this.filtroLongevidad || 
        raza.longevidad.toLowerCase().includes(this.filtroLongevidad.toLowerCase());
      
      const cumpleDescripcion = !this.filtroDescripcion || 
        raza.descripcion.toLowerCase().includes(this.filtroDescripcion.toLowerCase());

      return cumpleNombre && cumpleRegion && cumpleLongevidad && cumpleDescripcion;
    });
  }

  limpiarFiltros() {
    this.filtroNombre = '';
    this.filtroRegion = '';
    this.filtroLongevidad = '';
    this.filtroDescripcion = '';
    this.razasFiltradas = [...this.razasService.razas];
  }

  getColorCorrupcion(nivel: number): string {
    if (nivel <= 20) return '#22c55e';
    if (nivel <= 50) return '#f59e0b';
    return '#ef4444';
  }

  tieneFiltrosActivos(): boolean {
    return !!(this.filtroNombre || this.filtroRegion || this.filtroLongevidad || this.filtroDescripcion);
  }
}