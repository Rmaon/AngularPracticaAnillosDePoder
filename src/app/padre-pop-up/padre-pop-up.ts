import { Component } from '@angular/core';
import { ConfConfirm } from '../interfaces/conf_confirm';
import { ConfirmarPopupsComponent } from '../modales/confirmar_popups/confirmar_popups';

@Component({
  selector: 'app-padre-pop-up',
  imports: [ConfirmarPopupsComponent],
  templateUrl: './padre-pop-up.html',
  styleUrl: './padre-pop-up.css',
})

export class PadrePopUp {
  parametrosModal: ConfConfirm = {
    message1: '¿Estás seguro de que deseas continuar?',
    message2: '¿Estás seguro de que deseas continuar?',
    header: 'Confirmación requerida',
    severity: 'warn'
  };
}
