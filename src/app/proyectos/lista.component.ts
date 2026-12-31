import { Component } from '@angular/core'
import { Application, isAndroid } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { ProyectosService } from './proyectos.service'

@Component({ standalone: false, selector: 'lista-proyectos', templateUrl: './lista.component.html', styleUrls: ['./lista.component.css'] })
export class ListaComponent {
  esAndroid = isAndroid
  proyectos: ProyectosService['proyectos']
  mensaje = 'Bienvenido a mis proyectos STEAM'
  constructor(private servicio: ProyectosService) {
    this.proyectos = servicio.proyectos
    if (isAndroid) this.mensaje = 'Bienvenido desde Android'
  }
  abrirMenu(): void { (Application.getRootView() as RadSideDrawer).showDrawer() }
}
