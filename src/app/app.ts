import { Component, OnInit, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { environment } from '../environments/environment';
import { PaisesService } from './servicios/paises-service';
import { ConfirmarPopupsComponent } from './modales/confirmar_popups/confirmar_popups';
import { PadrePopUp } from "./padre-pop-up/padre-pop-up";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonModule, RouterLink, ConfirmarPopupsComponent, PadrePopUp],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('anillosDePoder');

  constructor(private paisService: PaisesService) {};

  paises : any[] = [];

  error = '';

  ngOnInit(): void {
    this.cargarPaises();
  }

  cargarPaises() {
    this.paisService.getAllCountriesAny().subscribe({
      next: data => {
        this.paises = data;
      },
      error:err => {
        this.error = err;
      }
    })
  }
  
}
