import { Component } from '@angular/core'

@Component({
  standalone: false,
  selector: 'acerca-proyectos',
  template: '<ActionBar title="Acerca de"></ActionBar><StackLayout class="contenido"><Label text="Roberto Lester Moreno Project" class="titulo" textWrap="true"></Label><Label text="Una aplicación sencilla para conocer proyectos STEAM." textWrap="true"></Label></StackLayout>',
})
export class AcercaComponent {}
