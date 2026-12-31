import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'
import { ListaComponent } from './lista.component'
import { AcercaComponent } from './acerca.component'

const routes: Routes = [
  { path: '', component: ListaComponent },
  { path: 'acerca', component: AcercaComponent },
]
@NgModule({ imports: [NativeScriptRouterModule.forChild(routes)], exports: [NativeScriptRouterModule] })
export class ProyectosRoutingModule {}
