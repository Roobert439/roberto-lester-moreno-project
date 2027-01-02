import { Directive, forwardRef } from '@angular/core'
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms'

@Directive({
  selector: '[nombreValido]',
  standalone: false,
  providers: [{ provide: NG_VALIDATORS, useExisting: forwardRef(() => NombreValidoDirective), multi: true }],
})
export class NombreValidoDirective implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    const valor = String(control.value || '').trim()
    return !valor || valor.length >= 3 ? null : { nombreValido: true }
  }
}
