import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs/operators';
import { LanguageService } from '../../core/services/language.service';
import { ContentService } from '../../core/services/content.service';
import { SeoService } from '../../core/services/seo.service';
import { UI } from '../../core/i18n';
import { whatsappLink } from '../../core/site.config';
import { BilingualText } from '../../core/models/portfolio.model';

@Component({
  selector: 'app-case-study-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <article class="wrap case">
      @if (study(); as c) {
        <a class="back" routerLink="/" fragment="proyectos">
          <svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H5M9 5.5 4.5 10 9 14.5" /></svg>
          {{ ui().cases.back }}
        </a>

        <header class="case-head">
          <h1>{{ c.title }}</h1>
          <p class="case-lead">{{ tr(c.summary) }}</p>
          <dl class="spec case-spec">
            <div class="spec-row"><dt>{{ ui().cases.client }}</dt><dd>{{ tr(c.client) }}</dd></div>
            <div class="spec-row"><dt>{{ ui().cases.role }}</dt><dd>{{ tr(c.role) }}</dd></div>
            <div class="spec-row"><dt>{{ ui().cases.year }}</dt><dd>{{ c.year }}</dd></div>
          </dl>
        </header>

        <div class="case-body">
          <section>
            <h2>{{ ui().cases.problem }}</h2>
            <p>{{ tr(c.problem) }}</p>
          </section>
          <section>
            <h2>{{ ui().cases.solution }}</h2>
            <p>{{ tr(c.solution) }}</p>
            @if (c.quote) { <blockquote>{{ tr(c.quote) }}</blockquote> }
          </section>
          <section>
            <h2>{{ ui().cases.result }}</h2>
            <p>{{ tr(c.result) }}</p>
          </section>
          <section>
            <h2>{{ ui().cases.architecture }}</h2>
            <dl class="career">
              @for (a of c.architecture; track a.label) {
                <div class="career-row"><dt>{{ a.label }}</dt><dd>{{ tr(a.detail) }}</dd></div>
              }
            </dl>
          </section>
          <section>
            <h2>{{ ui().cases.stack }}</h2>
            <p>{{ c.stack.join(', ') }}</p>
          </section>
        </div>

        <aside class="case-cta">
          <h2>{{ ui().cases.ctaTitle }}</h2>
          <p>{{ ui().cases.ctaBody }}</p>
          <a class="btn btn-primary" [href]="wa()" target="_blank" rel="noopener">
            <svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 15.8V5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5v6.2a1.5 1.5 0 0 1-1.5 1.5H7.2L4 15.8Z" /><path d="M7 8.2h6M7 10.6h4" /></svg>
            {{ ui().hero.whatsapp }}
          </a>
        </aside>

        @if (next(); as n) {
          <a class="case-next" [routerLink]="['/casos', n.id]">
            <span>{{ ui().cases.next }}</span>
            <b>{{ n.title }}</b>
            <svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5.5l4.5 4.5-4.5 4.5" /></svg>
          </a>
        }
      } @else {
        <header class="case-head">
          <h1>{{ ui().cases.notFound }}</h1>
          <a class="link" routerLink="/">{{ ui().cases.back }}</a>
        </header>
      }
    </article>
  `,
})
export class CaseStudyDetailComponent {
  private route = inject(ActivatedRoute);
  private language = inject(LanguageService);
  private content = inject(ContentService);
  private seo = inject(SeoService);

  readonly lang = this.language.currentLang;
  readonly ui = computed(() => UI[this.lang()]);
  readonly wa = computed(() => whatsappLink(this.ui().contact.waText));

  private id = toSignal(this.route.paramMap.pipe(map(p => p.get('id'))));
  readonly study = computed(() => this.content.cases.find(c => c.id === this.id()) ?? null);
  readonly next = computed(() => {
    const list = this.content.cases;
    const i = list.findIndex(c => c.id === this.id());
    return i < 0 ? null : list[(i + 1) % list.length];
  });

  tr = (t: BilingualText) => t[this.lang()];

  constructor() {
    effect(() => {
      const c = this.study();
      if (!c) return;
      this.seo.set({ title: c.title, description: this.tr(c.summary), path: `/casos/${c.id}`, type: 'article' });
    });
  }
}
