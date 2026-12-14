import { Injectable } from '@angular/core';

/**
 * El sitio es solo claro: la foto de portada tiene fondo blanco y la ficha se lee de día.
 * Se conserva el servicio para limpiar la preferencia oscura que guardaron versiones anteriores.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  constructor() {
    if (typeof window === 'undefined') return;
    try { localStorage.removeItem('ba-theme'); } catch { /* sin almacenamiento */ }
    document.documentElement.removeAttribute('data-theme');
  }
}
