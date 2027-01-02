import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptFormsModule, registerElement } from '@nativescript/angular'
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh'
import { ProyectosRoutingModule } from './proyectos-routing.module'
import { ListaComponent } from './lista.component'
import { DetalleComponent } from './detalle.component'
import { AcercaComponent } from './acerca.component'
import { NombreValidoDirective } from './nombre-valido.directive'

registerElement('PullToRefresh', () => PullToRefresh)

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, ProyectosRoutingModule],
  declarations: [ListaComponent, DetalleComponent, AcercaComponent, NombreValidoDirective],
  schemas: [NO_ERRORS_SCHEMA],
})
export class ProyectosModule {}
