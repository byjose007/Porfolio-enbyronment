import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { UI } from '../../core/i18n';
import { SITE } from '../../core/site.config';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="site-foot">
      <div class="wrap foot-inner">
        <div>
          <div>© {{ year }} Byron Armijos · {{ site.domain }}</div>
          <div class="muted">{{ ui().footer.line }}</div>
        </div>
        <nav aria-label="Pie">
          <a [href]="'mailto:' + site.email">{{ site.email }}</a>
          <a [href]="site.linkedin" target="_blank" rel="noopener">LinkedIn</a>
          <a [href]="site.github" target="_blank" rel="noopener">GitHub</a>
          <a routerLink="/notas">{{ ui().nav.notes }}</a>
        </nav>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  private language = inject(LanguageService);
  readonly ui = computed(() => UI[this.language.currentLang()]);
  readonly site = SITE;
  readonly year = new Date().getFullYear();
}
