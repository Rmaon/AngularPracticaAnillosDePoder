import { Routes } from '@angular/router';
import { Detalle } from './anillo/detalle/detalle';
import { Busqueda } from './anillo/busqueda/busqueda';
import { Crear } from './anillo/crear/crear';
import { DetalleRaza } from './raza/crearRaza/crearRaza';
import { BusquedaRazas } from './raza/busqueda-razas/busqueda-razas';
import { VerRazas } from './raza/ver-razas/ver-razas';
import { BuscarPersonaje } from './personajes/buscar-personaje/buscar-personaje';
import { PortadoresComponent } from './portadores-component/portadores-component';

export const routes: Routes = [
    { path: 'detalle', component: Detalle },
    { path: 'buscar', component: Busqueda },
    { path: 'crear', component: Crear },
    { path: 'verRazas', component: VerRazas },
    { path: 'crearRaza', component: DetalleRaza },
    { path: 'busquedaRazas', component: BusquedaRazas },
    { path: 'personajes', component: BuscarPersonaje },
    {path: 'Portadores', component: PortadoresComponent }
];