import { Injectable, signal, effect } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private isBrowser = typeof window !== 'undefined';
  private themeSignal = signal<Theme>(this.getInitialTheme());

  theme = this.themeSignal.asReadonly();

  constructor() {
    effect(() => {
      const current = this.themeSignal();
      if (!this.isBrowser) return;
      localStorage.setItem('ba-theme', current);
      const root = document.documentElement;
      if (current === 'dark') root.setAttribute('data-theme', 'dark');
      else root.removeAttribute('data-theme');
    });
  }

  toggleTheme() {
    this.themeSignal.update(t => (t === 'dark' ? 'light' : 'dark'));
  }

  private getInitialTheme(): Theme {
    if (!this.isBrowser) return 'light';
    const saved = localStorage.getItem('ba-theme');
    return saved === 'dark' ? 'dark' : 'light';
  }
}
