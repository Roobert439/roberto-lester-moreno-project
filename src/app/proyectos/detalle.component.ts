import { Component } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import { Proyecto, ProyectosService } from './proyectos.service'

@Component({
  standalone: false,
  selector: 'detalle-proyecto',
  template: `
    <ActionBar title="Detalle del proyecto">
      <NavigationButton text="Volver" android.systemIcon="ic_menu_back" (tap)="volver()"></NavigationButton>
    </ActionBar>
    <StackLayout class="contenido" *ngIf="proyecto">
      <Label [text]="proyecto.nombre" class="titulo" textWrap="true"></Label>
      <Label [text]="proyecto.descripcion" textWrap="true"></Label>
      <Label [text]="'Categoría: ' + proyecto.categoria" textWrap="true"></Label>
    </StackLayout>
    <Label *ngIf="!proyecto" text="No se encontró el proyecto."></Label>
  `,
})
export class DetalleComponent {
  proyecto: Proyecto | undefined
  constructor(route: ActivatedRoute, servicio: ProyectosService, private router: RouterExtensions) {
    this.proyecto = servicio.proyectos.find(p => p.id === Number(route.snapshot.paramMap.get('id')))
  }
  volver(): void { this.router.back() }
}
