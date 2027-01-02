import { Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Application, EventData, View, action, isAndroid } from '@nativescript/core'
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Proyecto, ProyectosService } from './proyectos.service'

@Component({ standalone: false, selector: 'lista-proyectos', templateUrl: './lista.component.html', styleUrls: ['./lista.component.css'] })
export class ListaComponent {
  busqueda = ''
  esAndroid = isAndroid
  constructor(public servicio: ProyectosService, private router: RouterExtensions) {}
  get resultados(): Proyecto[] {
    const texto = (this.busqueda || '').trim().toLocaleLowerCase()
    return this.servicio.proyectos.filter(p => (p.nombre + ' ' + p.categoria).toLocaleLowerCase().includes(texto))
  }
  abrirMenu(): void { (Application.getRootView() as RadSideDrawer).showDrawer() }
  abrirProyecto(proyecto: Proyecto): void { this.router.navigate(['/proyectos/detalle', proyecto.id]) }
  actualizar(args: EventData): void {
    const control = args.object as PullToRefresh
    this.servicio.agregarAleatorio()
    control.refreshing = false
    this.notificar('Se agregó una idea nueva')
  }
  async cambiarCategoria(proyecto: Proyecto): Promise<void> {
    const opcion = await action({ title: 'Selecciona una categoría', cancelButtonText: 'Cancelar', actions: ['Robótica', 'Medio ambiente', 'Ciudad', 'Educación'] })
    if (opcion && opcion !== 'Cancelar') {
      proyecto.categoria = opcion
      this.notificar('Categoría actualizada')
    }
  }
  favorito(proyecto: Proyecto, args: EventData): void {
    proyecto.favorito = !proyecto.favorito
    const vista = args.object as View
    vista.animate({ rotate: 360, duration: 450 }).then(() => { vista.rotate = 0 })
    this.notificar(proyecto.favorito ? 'Agregado a favoritos' : 'Eliminado de favoritos')
  }
  private notificar(mensaje: string): void {
    if (isAndroid) android.widget.Toast.makeText(Application.android.context, mensaje, android.widget.Toast.LENGTH_SHORT).show()
  }
}
