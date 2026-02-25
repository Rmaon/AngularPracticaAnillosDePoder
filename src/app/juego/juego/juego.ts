import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ProgressBarModule } from 'primeng/progressbar';
import { TagModule } from 'primeng/tag';
import { BadgeModule } from 'primeng/badge';
import { DividerModule } from 'primeng/divider';
import { MessageModule } from 'primeng/message';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { JuegoService, JuegoDTO, PartidaDTO } from '../../servicios/juego-service';

type EstadoJuego = 'inicio' | 'jugando' | 'respondiendo' | 'victoria' | 'derrota';

@Component({
  selector: 'app-juego',
  imports: [
    CommonModule,
    ButtonModule,
    CardModule,
    ProgressBarModule,
    TagModule,
    BadgeModule,
    DividerModule,
    MessageModule,
    ToastModule,
  ],
  providers: [MessageService],
  templateUrl: './juego.html',
  styleUrl: './juego.css',
})
export class JuegoComponent {

  estado = signal<EstadoJuego>('inicio');
  preguntaActual = signal<JuegoDTO | null>(null);
  partidaActual = signal<PartidaDTO | null>(null);
  respuestaSeleccionada = signal<number | null>(null);
  resultadoRespuesta = signal<boolean | null>(null);
  cargando = signal(false);
  numeroPreguntaActual = signal(0);

  readonly maxPreguntas = 5;
  private preguntasUsadas = new Set<number>();
  private idsPreguntas = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  progresoBarValue = computed(() => (this.partidaActual()?.numeroCorrectas ?? 0) * 20);

  respuestasOrdenadas = computed(() => {
    const p = this.preguntaActual();
    if (!p) return [];
    return [
      { numero: 1, texto: p.respuesta1 },
      { numero: 2, texto: p.respuesta2 },
      { numero: 3, texto: p.respuesta3 },
      { numero: 4, texto: p.respuesta4 },
    ];
  });

  constructor(
    private juegoService: JuegoService,
    private messageService: MessageService,
    private router: Router
  ) {}

  iniciarPartida(): void {
    this.preguntasUsadas.clear();
    this.numeroPreguntaActual.set(0);
    this.preguntaActual.set(null);
    this.partidaActual.set(null);
    this.respuestaSeleccionada.set(null);
    this.resultadoRespuesta.set(null);
    this.cargando.set(true);
    this.estado.set('jugando');

    this.juegoService.empezarPartida().subscribe({
      next: (partida) => {
        this.partidaActual.set(partida);
        this.cargarSiguientePregunta();
      },
      error: () => {
        this.cargando.set(false);
        this.estado.set('inicio');
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo iniciar la partida. Comprueba la conexión con el servidor.',
        });
      },
    });
  }

  private cargarSiguientePregunta(): void {
    const disponibles = this.idsPreguntas.filter(id => !this.preguntasUsadas.has(id));

    if (disponibles.length === 0) {
      this.finalizarConVictoria();
      return;
    }

    const idAleatorio = disponibles[Math.floor(Math.random() * disponibles.length)];
    this.preguntasUsadas.add(idAleatorio);
    this.numeroPreguntaActual.update(n => n + 1);
    this.respuestaSeleccionada.set(null);
    this.resultadoRespuesta.set(null);
    this.estado.set('jugando');
    this.cargando.set(true);

    this.juegoService.obtenerPregunta(idAleatorio).subscribe({
      next: (pregunta) => {
        this.preguntaActual.set(pregunta);
        this.cargando.set(false);
      },
      error: () => {
        this.cargando.set(false);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo cargar la pregunta.',
        });
      },
    });
  }

  seleccionarRespuesta(numero: number): void {
    const pregunta = this.preguntaActual();
    const partida = this.partidaActual();
    if (this.estado() !== 'jugando' || !pregunta || !partida) return;

    this.respuestaSeleccionada.set(numero);
    this.estado.set('respondiendo');

    this.juegoService.comprobarRespuesta(pregunta.id, numero).subscribe({
      next: (esCorrecta) => {
        this.resultadoRespuesta.set(esCorrecta);

        if (esCorrecta) {
          this.messageService.add({ severity: 'success', summary: '¡Correcto!', detail: 'Has acertado.', life: 1500 });

          this.juegoService.marcarCorrecta(partida.id).subscribe({
            next: (partidaActualizada) => {
              this.partidaActual.set(partidaActualizada);
              if (partidaActualizada.numeroCorrectas >= this.maxPreguntas) {
                setTimeout(() => this.finalizarConVictoria(), 1500);
              } else {
                setTimeout(() => this.cargarSiguientePregunta(), 1500);
              }
            },
            error: () => {
              const correctasActuales = (partida.numeroCorrectas ?? 0) + 1;
              this.partidaActual.set({ ...partida, numeroCorrectas: correctasActuales });
              if (correctasActuales >= this.maxPreguntas) {
                setTimeout(() => this.finalizarConVictoria(), 1500);
              } else {
                setTimeout(() => this.cargarSiguientePregunta(), 1500);
              }
            },
          });

        } else {
          this.messageService.add({ severity: 'error', summary: '¡Incorrecto!', detail: 'Has fallado. Fin del juego.', life: 2000 });

          this.juegoService.finalizarPartida(partida.id).subscribe({
            next: (partidaFinalizada) => {
              this.partidaActual.set(partidaFinalizada);
              setTimeout(() => this.finalizarConDerrota(), 2000);
            },
            error: () => {
              setTimeout(() => this.finalizarConDerrota(), 2000);
            },
          });
        }
      },
      error: () => {
        this.estado.set('jugando');
        this.respuestaSeleccionada.set(null);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al comprobar la respuesta.',
        });
      },
    });
  }

  private finalizarConVictoria(): void {
    this.estado.set('victoria');
    const partida = this.partidaActual();
    if (partida) {
      this.juegoService.guardarPartidaLocal({
        id: partida.id,
        fecha: new Date().toISOString(),
        resultado: 'victoria',
        correctas: partida.numeroCorrectas,
        totalPreguntas: this.numeroPreguntaActual(),
      });
    }
  }

  private finalizarConDerrota(): void {
    this.estado.set('derrota');
    const partida = this.partidaActual();
    if (partida) {
      this.juegoService.guardarPartidaLocal({
        id: partida.id,
        fecha: new Date().toISOString(),
        resultado: 'derrota',
        correctas: partida.numeroCorrectas,
        totalPreguntas: this.numeroPreguntaActual(),
      });
    }
  }

  irAEstadisticas(): void {
    this.router.navigate(['/estadisticas']);
  }
}