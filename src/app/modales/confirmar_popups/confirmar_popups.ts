import { Component, Input, input } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { ToastModule } from 'primeng/toast';
import { ConfConfirm } from '../../interfaces/conf_confirm';


@Component({
  selector: 'component-confirmar-popups',
  imports: [ButtonModule, ConfirmPopupModule, ToastModule],
  providers: [ConfirmationService, MessageService],
  templateUrl: './confirmar_popups.html',
  styleUrl: './confirmar_popups.css',
})

export class ConfirmarPopupsComponent {

  @Input() config!: ConfConfirm;
  
  confirm2: any;
  confirm1($event: MouseEvent) {
    throw new Error('Method not implemented.');
  }
  confirm($event: PointerEvent) {
    throw new Error('Method not implemented.');
  }
  constructor(
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  
}