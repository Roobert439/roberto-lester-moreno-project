import { Injectable } from '@angular/core'

export interface Proyecto {
  id: number
  nombre: string
  descripcion: string
  categoria: string
  favorito: boolean
}

@Injectable({ providedIn: 'root' })
export class ProyectosService {
  proyectos: Proyecto[] = [
    { id: 1, nombre: 'Macetero inteligente', descripcion: 'Un sensor ayuda a conocer la humedad de la tierra.', categoria: 'Medio ambiente', favorito: false },
    { id: 2, nombre: 'Semáforo peatonal', descripcion: 'Un sistema de luces para practicar seguridad vial.', categoria: 'Ciudad', favorito: false },
    { id: 3, nombre: 'Aula inteligente', descripcion: 'Sensores para observar el ambiente del salón.', categoria: 'Educación', favorito: false },
  ]
  private siguienteId = 4
  agregarAleatorio(): void {
    const ideas = [
      { nombre: 'Estación meteorológica', descripcion: 'Registra cambios en el ambiente.', categoria: 'Medio ambiente' },
      { nombre: 'Alarma de inundación', descripcion: 'Advierte cuando sube el nivel del agua.', categoria: 'Ciudad' },
      { nombre: 'Robot explorador', descripcion: 'Recorre una ruta y detecta obstáculos.', categoria: 'Robótica' },
    ]
    const idea = ideas[Math.floor(Math.random() * ideas.length)]
    this.proyectos.unshift({ ...idea, id: this.siguienteId++, favorito: false })
  }
}
