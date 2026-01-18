import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Razas } from '../../clases/razas';
import { Raza } from '../../interfaces/raza';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { SliderModule } from 'primeng/slider';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-detalle-raza',
  imports: [
    ReactiveFormsModule,
    SelectModule,
    InputTextModule,
    TextareaModule,
    SelectButtonModule,
    ButtonModule,
    SliderModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './crearRaza.html',
  styleUrl: './crearRaza.css',
})
export class DetalleRaza {

  razasService = Razas.obtenerInstancia();

  regiones = ['Mordor', 'Rivendel', 'La Comarca', 'Moria', 'Erebor', 'Gondor', 'Rohan', 'Lothlórien', 'Isengard', 'Valinor'];
  afinidades = [
    { label: 'Tiene', value: true },
    { label: 'No tiene', value: false }
  ];

  formulario: FormGroup = new FormGroup({
    nombre: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),
    descripcion: new FormControl('', [
      Validators.required,
      Validators.minLength(10)
    ]),
    longevidad: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),
    nivelCorrupcion: new FormControl(50, [
      Validators.required,
      Validators.min(0),
      Validators.max(100)
    ]),
    regionPrincipal: new FormControl('', [
      Validators.required
    ]),
    afinidadMagica: new FormControl(false, [
      Validators.required
    ])
  });

  constructor(private messageService: MessageService) { }

  enviar() {
    if (this.formulario.valid) {
      const nuevaRaza: Raza = {
        id: 0, // El método agregarRaza asignará el ID automáticamente
        ...this.formulario.value
      };

      this.razasService.agregarRaza(nuevaRaza);

      this.messageService.add({
        severity: 'success',
        summary: 'Raza creada',
        detail: `La raza "${nuevaRaza.nombre}" ha sido creada exitosamente`
      });

      this.limpiar();
    } else {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Por favor, completa todos los campos correctamente'
      });
    }
  }

  limpiar() {
    this.formulario.reset({
      nombre: '',
      descripcion: '',
      longevidad: '',
      nivelCorrupcion: 50,
      regionPrincipal: '',
      afinidadMagica: false
    });
  }
}