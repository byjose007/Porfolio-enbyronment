import { Component, input, isDevMode } from '@angular/core';
import { SITE } from '../../core/site.config';

/**
 * Marca un hueco de contenido que falta por añadir.
 * Se ve siempre en `ng serve`. En producción solo si SITE.showPendingInProduction = true.
 *
 * Uso: <app-pending label="Testimonio" hint="Cita de 1–2 frases + nombre y cargo" />
 */
@Component({
  selector: 'app-pending',
  standalone: true,
  template: `
    @if (visible) {
      <div class="pending" role="note">
        <span class="pending-tag">PENDIENTE · {{ label() }}</span>
        <p>{{ hint() }}</p>
        @if (where()) {
          <code>{{ where() }}</code>
        }
      </div>
    }
  `,
})
export class PendingComponent {
  label = input.required<string>();
  hint = input.required<string>();
  /** Archivo donde se edita el contenido. */
  where = input<string>('');

  readonly visible = isDevMode() || SITE.showPendingInProduction;
}
