import { ChangeDetectionStrategy, Component, HostListener, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs/operators';
import { LanguageService } from '../../core/services/language.service';
import { UI } from '../../core/i18n';
import { whatsappLink } from '../../core/site.config';

@Component({
  selector: 'app-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <a class="skip" href="#main">{{ ui().skip }}</a>
    <header class="site-head">
      <div class="wrap head-inner">
        <a routerLink="/" class="wordmark" (click)="open.set(false)">Byron Armijos</a>

        <nav class="nav" [attr.aria-label]="ui().navLabel">
          @for (item of links; track item.id) {
            <a routerLink="/" [fragment]="item.id">{{ ui().nav[item.key] }}</a>
          }
        </nav>

        <div class="head-end">
          <span class="lang" role="group" aria-label="Idioma / Language">
            <button type="button" [class.on]="lang() === 'es'" [attr.aria-pressed]="lang() === 'es'" (click)="language.setLanguage('es')" lang="es">ES</button>
            <button type="button" [class.on]="lang() === 'en'" [attr.aria-pressed]="lang() === 'en'" (click)="language.setLanguage('en')" lang="en">EN</button>
          </span>
          <a class="btn btn-sm head-cta" [href]="wa()" target="_blank" rel="noopener">{{ ui().talk }}</a>
          <button type="button" class="menu-btn" (click)="open.set(!open())" [attr.aria-expanded]="open()" aria-controls="drawer">
            {{ open() ? ui().close : ui().menu }}
          </button>
        </div>
      </div>

      <nav id="drawer" class="drawer" [class.open]="open()" [attr.aria-label]="ui().navLabel">
        @for (item of links; track item.id) {
          <a routerLink="/" [fragment]="item.id" (click)="open.set(false)">{{ ui().nav[item.key] }}</a>
        }
      </nav>
    </header>
  `,
})
export class HeaderComponent {
  readonly language = inject(LanguageService);
  private router = inject(Router);

  readonly lang = this.language.currentLang;
  readonly ui = computed(() => UI[this.lang()]);
  readonly wa = computed(() => whatsappLink(this.ui().contact.waText));
  readonly open = signal(false);

  readonly links = [
    { id: 'servicios', key: 'services' },
    { id: 'proyectos', key: 'cases' },
    { id: 'sobre-mi', key: 'about' },
    { id: 'contacto', key: 'contact' },
  ] as const;

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.open()) this.open.set(false);
  }

  constructor() {
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => this.open.set(false));
  }
}
