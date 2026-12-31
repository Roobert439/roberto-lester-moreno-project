import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'
import { ProyectosRoutingModule } from './proyectos-routing.module'
import { ListaComponent } from './lista.component'
import { AcercaComponent } from './acerca.component'

@NgModule({
  imports: [NativeScriptCommonModule, ProyectosRoutingModule],
  declarations: [ListaComponent, AcercaComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class ProyectosModule {}
