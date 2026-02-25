import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PersonajesService } from '../../servicios/personajes-service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-buscar-personaje',
  imports: [CommonModule, FormsModule, ConfirmDialogModule, ToastModule],
  providers: [ConfirmationService, MessageService],
  templateUrl: './buscar-personaje.html',
  styleUrl: './buscar-personaje.css',
})
export class BuscarPersonaje implements OnInit {

  personajes: any[] = [];
  error = '';

  // ID del personaje cuyo panel de edición está abierto (null = ninguno)
  personajeEditandoId: number | null = null;
  // Copia del formulario de edición
  formEdicion: any = {};
  guardando = false;

  razasDisponibles = ['ELFO', 'ENANO', 'HUMANO', 'MAIAR', 'ORCO'];

  constructor(
    private personajeService: PersonajesService,
    private cdr: ChangeDetectorRef,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.cargarPersonajes();
  }

  cargarPersonajes() {
    this.personajeService.obtenerPersonajes().subscribe({
      next: data => {
        this.personajes = data;
        this.cdr.detectChanges();
      },
      error: () => { this.error = 'Se ha producido un error al cargar los personajes.'; }
    });
  }

  // ── EDICIÓN INLINE ───────────────────────────────────────────────
  editar(personaje: any) {
    if (this.personajeEditandoId === personaje.id) {
      // Si ya está abierto, lo cierra
      this.personajeEditandoId = null;
      return;
    }
    // Abre el panel con una copia del personaje
    this.personajeEditandoId = personaje.id;
    this.formEdicion = { ...personaje };
  }

  cancelarEdicion() {
    this.personajeEditandoId = null;
    this.formEdicion = {};
  }

  guardarEdicion() {
    if (!this.personajeEditandoId) return;
    this.guardando = true;

    this.personajeService.actualizarPersonaje(this.personajeEditandoId, this.formEdicion).subscribe({
      next: (actualizado) => {
        const idx = this.personajes.findIndex(p => p.id === this.personajeEditandoId);
        if (idx !== -1) this.personajes[idx] = actualizado;
        this.personajeEditandoId = null;
        this.formEdicion = {};
        this.guardando = false;
        this.cdr.detectChanges();
        this.messageService.add({
          severity: 'success',
          summary: 'Guardado',
          detail: 'Personaje actualizado correctamente.',
          life: 3000
        });
      },
      error: () => {
        this.guardando = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo actualizar el personaje.',
          life: 3000
        });
      }
    });
  }

  // ── BAJA FÍSICA ──────────────────────────────────────────────────
  confirmarBajaFisica(personaje: any) {
    this.confirmationService.confirm({
      message: `Se va a borrar de forma definitiva el registro de <strong>${personaje.nombre}</strong>. ¿Estás seguro que deseas borrarlo?`,
      header: 'Baja física',
      acceptLabel: 'Aceptar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.personajeService.bajaFisica(personaje.id).subscribe({
          next: () => {
            this.personajes = this.personajes.filter(p => p.id !== personaje.id);
            if (this.personajeEditandoId === personaje.id) this.personajeEditandoId = null;
            this.cdr.detectChanges();
          },
          error: () => {
            this.messageService.add({
              severity: 'error',
              summary: 'No se puede borrar',
              detail: `No se puede borrar ${personaje.nombre} porque es portador de un anillo.`,
              life: 4000
            });
          }
        });
      }
    });
  }

  // ── BAJA LÓGICA / REACTIVAR ──────────────────────────────────────
  confirmarBajaOReactivar(personaje: any) {
    const esBaja = !!personaje.fechaBaja;

    if (esBaja) {
      this.confirmationService.confirm({
        message: `¿Deseas reactivar el personaje <strong>${personaje.nombre}</strong>?`,
        header: 'Reactivar personaje',
        acceptLabel: 'Aceptar',
        rejectLabel: 'Cancelar',
        accept: () => {
          this.personajeService.reactivar(personaje.id).subscribe({
            next: (actualizado) => {
              const idx = this.personajes.findIndex(p => p.id === personaje.id);
              if (idx !== -1) this.personajes[idx] = actualizado;
              this.cdr.detectChanges();
              this.messageService.add({ severity: 'success', summary: 'Reactivado', detail: `${personaje.nombre} ha sido reactivado.`, life: 3000 });
            },
            error: () => {
              this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo reactivar el personaje.', life: 3000 });
            }
          });
        }
      });
    } else {
      this.confirmationService.confirm({
        message: `Se va a dar de baja el personaje <strong>${personaje.nombre}</strong>. ¿Estás seguro?`,
        header: 'Baja lógica',
        acceptLabel: 'Aceptar',
        rejectLabel: 'Cancelar',
        acceptButtonStyleClass: 'p-button-warning',
        accept: () => {
          this.personajeService.bajaLogica(personaje.id).subscribe({
            next: (actualizado) => {
              const idx = this.personajes.findIndex(p => p.id === personaje.id);
              if (idx !== -1) this.personajes[idx] = actualizado;
              this.cdr.detectChanges();
              this.messageService.add({ severity: 'success', summary: 'Baja realizada', detail: `${personaje.nombre} ha sido dado de baja.`, life: 3000 });
            },
            error: () => {
              this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo dar de baja el personaje.', life: 3000 });
            }
          });
        }
      });
    }
  }
}