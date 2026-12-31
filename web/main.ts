import 'zone.js'
import '@angular/compiler'
import { Component, inject } from '@angular/core'
import { CommonModule } from '@angular/common'
import { bootstrapApplication } from '@angular/platform-browser'
import { ProyectosService } from '../src/app/proyectos/proyectos.service'
import './style.css'

@Component({
  selector: 'app-web',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header><strong>Roberto Lester Moreno Project</strong></header>
    <main>
      <h1>Proyectos STEAM</h1>
      <p>Ideas sencillas para aprender con tecnología.</p>
      <article *ngFor="let proyecto of proyectos">
        <h2>{{ proyecto.nombre }}</h2><p>{{ proyecto.descripcion }}</p>
      </article>
    </main>
  `,
})
class AppWebComponent {
  proyectos = inject(ProyectosService).proyectos
}
bootstrapApplication(AppWebComponent).catch(console.error)
