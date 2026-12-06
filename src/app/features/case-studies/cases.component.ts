import { Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PendingComponent } from '../../shared/components/pending.component';
import { LanguageService } from '../../core/services/language.service';
import { ContentService } from '../../core/services/content.service';
import { SeoService } from '../../core/services/seo.service';
import { UI } from '../../core/i18n';
import { BilingualText } from '../../core/models/portfolio.model';

@Component({
  selector: 'app-cases',
  standalone: true,
  imports: [RouterLink, PendingComponent],
  template: `
    <div class="wrap" style="padding-bottom: 96px">
      <header class="page-head">
        <span class="eyebrow">{{ ui().cases.eyebrow }}</span>
        <h1 class="h-page">{{ ui().cases.title }}</h1>
        <p class="lead">{{ ui().cases.lead }}</p>
      </header>

      <ol class="case-list">
        @for (c of cases; track c.id; let i = $index) {
          <li>
            <a class="case-row" [routerLink]="['/casos', c.id]">
              <span class="no">{{ '0' + (i + 1) }}</span>
              <div>
                <h3>{{ c.title }}</h3>
                <span class="kind">{{ tr(c.kind) }} · {{ c.year }}</span>
              </div>
              <p>{{ tr(c.summary) }}</p>
              <span class="go">{{ ui().cases.read }} <span class="arrow">→</span></span>
            </a>
          </li>
        }
      </ol>

      @for (p of pending; track p.title) {
        <app-pending [label]="'Caso: ' + p.title" [hint]="p.hint" where="src/app/core/services/content.service.ts → cases" />
      }
    </div>
  `,
})
export class CasesComponent {
  private language = inject(LanguageService);
  private content = inject(ContentService);
  private seo = inject(SeoService);

  readonly lang = this.language.currentLang;
  readonly ui = computed(() => UI[this.lang()]);
  readonly cases = this.content.cases;
  readonly pending = this.content.pendingCases;

  tr = (t: BilingualText) => t[this.lang()];

  constructor() {
    effect(() => {
      const es = this.lang() === 'es';
      this.seo.set({
        title: es ? 'Casos' : 'Case studies',
        description: es
          ? 'DataLog, VY Vortex y Pegasi: problema, solución, resultado y arquitectura.'
          : 'DataLog, VY Vortex and Pegasi: problem, solution, result and architecture.',
        path: '/casos',
      });
    });
  }
}
