import { Injectable } from '@angular/core'

@Injectable({ providedIn: 'root' })
export class ProyectosService {
  proyectos = [
    { nombre: 'Macetero inteligente', descripcion: 'Un sensor ayuda a conocer la humedad de la tierra.' },
    { nombre: 'Semáforo peatonal', descripcion: 'Un sistema de luces para practicar seguridad vial.' },
    { nombre: 'Aula inteligente', descripcion: 'Sensores para observar el ambiente del salón.' },
  ]
}
