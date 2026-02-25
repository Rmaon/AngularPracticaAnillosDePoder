import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-portadores-component',
  imports: [FormsModule],
  templateUrl: './portadores-component.html',
  styleUrl: './portadores-component.css',
})
export class PortadoresComponent implements OnInit {



  nombreAnillo = '';
  nombrePortador = '';
  nCorrupcion = 0;
  raza = '';

  ngOnInit(): void {

    this.nombreAnillo = localStorage.getItem('nombreAnillo') || '';
    this.nombrePortador = localStorage.getItem('nombrePortador') || '';
    //this.nCorrupcion = JSON.parse(localStorage.getItem('nCorrupcion') || '0');
    this.raza = localStorage.getItem('raza') || '';
  }


  guardarDatos() {
    localStorage.setItem('nombreAnillo', this.nombreAnillo);
    localStorage.setItem('nombrePortador', this.nombrePortador);
    localStorage.setItem('nCorrupcion', JSON.stringify(this.nCorrupcion));
    localStorage.setItem('raza', this.raza);
    alert("Ole tu polla que se ha guardado todo en el localStorage");
  }
}
