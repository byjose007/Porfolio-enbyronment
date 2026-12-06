import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs/operators';
import { LanguageService } from '../../core/services/language.service';
import { ThemeService } from '../../core/services/theme.service';
import { UI } from '../../core/i18n';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgTemplateOutlet],
  template: `
    <a class="skip" href="#main">{{ lang() === 'es' ? 'Saltar al contenido' : 'Skip to content' }}</a>
    <header class="site-head" [class.scrolled]="scrolled()">
      <div class="wrap head-inner">
        <a routerLink="/" class="wordmark" (click)="open.set(false)">Byron Armijos<span class="dot">.</span></a>

        <nav class="nav" aria-label="Principal">
          @for (item of links; track item.path) {
            <a [routerLink]="item.path" routerLinkActive="on">{{ ui().nav[item.key] }}</a>
          }
          <ng-container *ngTemplateOutlet="tools" />
        </nav>

        <button class="menu-btn" (click)="open.set(!open())" [attr.aria-expanded]="open()" aria-controls="drawer">
          {{ open() ? ui().close : ui().menu }}
        </button>
      </div>
    </header>

    <div id="drawer" class="drawer" [class.open]="open()">
      @for (item of links; track item.path) {
        <a [routerLink]="item.path" routerLinkActive="on" (click)="open.set(false)">{{ ui().nav[item.key] }}</a>
      }
      <div class="head-tools">
        <button class="tool" [class.on]="lang() === 'es'" (click)="language.setLanguage('es')" lang="es">ES</button>
        <span class="tool-sep">/</span>
        <button class="tool" [class.on]="lang() === 'en'" (click)="language.setLanguage('en')" lang="en">EN</button>
        <span class="tool-sep">·</span>
        <button class="tool" (click)="theme.toggleTheme()">{{ theme.theme() === 'dark' ? ui().themeLight : ui().themeDark }}</button>
      </div>
    </div>

    <ng-template #tools>
      <span class="head-tools desk">
        <button class="tool" [class.on]="lang() === 'es'" (click)="language.setLanguage('es')" lang="es" aria-label="Español">ES</button>
        <span class="tool-sep">/</span>
        <button class="tool" [class.on]="lang() === 'en'" (click)="language.setLanguage('en')" lang="en" aria-label="English">EN</button>
        <span class="tool-sep">·</span>
        <button class="tool" (click)="theme.toggleTheme()" [attr.aria-label]="theme.theme() === 'dark' ? ui().themeLight : ui().themeDark">
          {{ theme.theme() === 'dark' ? '☼' : '☾' }}
        </button>
      </span>
    </ng-template>
  `,
})
export class HeaderComponent {
  readonly language = inject(LanguageService);
  readonly theme = inject(ThemeService);
  private router = inject(Router);

  readonly lang = this.language.currentLang;
  readonly ui = computed(() => UI[this.lang()]);
  readonly open = signal(false);
  readonly scrolled = signal(false);

  readonly links = [
    { path: '/servicios', key: 'services' },
    { path: '/casos', key: 'cases' },
    { path: '/perfil', key: 'profile' },
    { path: '/contacto', key: 'contact' },
  ] as const;

  constructor() {
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => this.open.set(false));
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 8);
  }
}
