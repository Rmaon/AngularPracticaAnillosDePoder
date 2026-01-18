import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Anillos } from '../../clases/anillos';
import { Anillo } from '../../interfaces/anillo';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { SelectModule } from 'primeng/select';
import { SliderModule } from 'primeng/slider';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-crear',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    InputTextModule,
    TextareaModule,
    SelectModule,
    SliderModule,
    ButtonModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './crear.html',
  styleUrl: './crear.css',
})
export class Crear {
  razasDisdponibles: string[] = ['Elfo', 'Enano', 'Humano', 'Maiar', 'Oscuro'];
  anillosService = Anillos.obtenerInstancia();

  formulario: FormGroup = new FormGroup({
    nombre: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),
    portador: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),
    raza: new FormControl('', [
      Validators.required
    ]),
    poder: new FormControl('', [
      Validators.required,
      Validators.minLength(10)
    ]),
    corrupcion: new FormControl(50, [
      Validators.required,
      Validators.min(0),
      Validators.max(100)
    ])
  });
  constructor(private messageService: MessageService) { }

  crearAnillo() {
    if (this.formulario.valid) {
      const nuevoAnillo: Anillo = {
        nombre: this.formulario.value.nombre,
        portador: this.formulario.value.portador,
        raza: this.formulario.value.raza,
        poder: this.formulario.value.poder,
        corrupcion: this.formulario.value.corrupcion
      };
      this.anillosService.agregarAnillo(nuevoAnillo);
      this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Anillo creado correctamente' });
      this.limpiar();
    }
  }

  limpiar(){
    this.formulario.reset({
      nombre: '',
      portador: '',
      raza: '',
      poder: '',
      corrupcion: 50
    });
  }
}