import { Injectable, afterNextRender, effect, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';

export type Lang = 'es' | 'en';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private isBrowser = typeof window !== 'undefined';
  private document = inject(DOCUMENT);
  // Arranca siempre en 'es' para coincidir con el HTML prerenderizado (SSR) sin mismatch de hidratación.
  private langSignal = signal<Lang>('es');
  private hydrated = false;

  currentLang = this.langSignal.asReadonly();

  constructor() {
    afterNextRender(() => {
      const detected = this.detectClientLang();
      this.hydrated = true;
      if (detected !== this.langSignal()) {
        this.langSignal.set(detected);
      }
    });

    effect(() => {
      const currentLang = this.langSignal();
      if (this.isBrowser && this.hydrated) {
        try {
          localStorage.setItem('ba-lang', currentLang);
        } catch {
          /* almacenamiento no disponible */
        }
      }
      this.document.documentElement.setAttribute('lang', currentLang);
    });
  }

  setLanguage(lang: Lang) {
    this.hydrated = true;
    this.langSignal.set(lang);
  }

  toggleLanguage() {
    this.setLanguage(this.langSignal() === 'es' ? 'en' : 'es');
  }

  private detectClientLang(): Lang {
    try {
      const saved = localStorage.getItem('ba-lang');
      if (saved === 'es' || saved === 'en') return saved;
    } catch {
      /* almacenamiento no disponible */
    }
    const browserLang = typeof navigator !== 'undefined' ? navigator.language.slice(0, 2) : 'es';
    return browserLang === 'es' ? 'es' : 'en';
  }
}
