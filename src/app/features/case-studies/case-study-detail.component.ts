import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PendingComponent } from '../../shared/components/pending.component';
import { map } from 'rxjs/operators';
import { LanguageService } from '../../core/services/language.service';
import { ContentService } from '../../core/services/content.service';
import { SeoService } from '../../core/services/seo.service';
import { UI } from '../../core/i18n';
import { BilingualText } from '../../core/models/portfolio.model';

@Component({
  selector: 'app-case-study-detail',
  standalone: true,
  imports: [RouterLink, PendingComponent],
  template: `
    <div class="wrap" style="padding-bottom: 96px">
      @if (study(); as c) {
        <header class="page-head" style="padding-bottom: 0">
          <a class="back" routerLink="/casos">← {{ ui().cases.back }}</a>
          <span class="eyebrow">{{ tr(c.kind) }}</span>
          <h1 class="h-page">{{ c.title }}</h1>
          <p class="lead">{{ tr(c.summary) }}</p>

          <div class="case-meta">
            <div><span class="lbl">{{ ui().cases.client }}</span><div class="v">{{ tr(c.client) }}</div></div>
            <div><span class="lbl">{{ ui().cases.role }}</span><div class="v">{{ tr(c.role) }}</div></div>
            <div><span class="lbl">{{ ui().cases.year }}</span><div class="v">{{ c.year }}</div></div>
          </div>
        </header>

        <section class="sec-tight" style="padding-top: 56px">
          <div class="case-body">
            <h2>{{ ui().cases.problem }}</h2>
            <p>{{ tr(c.problem) }}</p>

            <h2>{{ ui().cases.solution }}</h2>
            <p>{{ tr(c.solution) }}</p>

            @if (c.quote) {
              <span></span>
              <p class="pull">{{ tr(c.quote) }}</p>
            }

            <h2>{{ ui().cases.result }}</h2>
            <div>
              <p>{{ tr(c.result) }}</p>
              @if (c.id === 'datalog') {
                <app-pending label="Vídeo demo de DataLog (90 s)" hint="Una anomalía entrando, el diagnóstico con la fuente citada y un caso en el que el sistema se abstiene. Es la prueba más fuerte de «no inventa»." />
              }
            </div>

            <h2>{{ ui().cases.architecture }}</h2>
            <div>
              <ol class="arch">
                @for (a of c.architecture; track a.label) {
                  <li><b>{{ a.label }}</b><span>{{ tr(a.detail) }}</span></li>
                }
              </ol>
              <app-pending
                label="Diagrama o captura real"
                hint="Opcional: una captura de la interfaz (sin datos sensibles del cliente) o el diagrama de arquitectura real exportado a SVG/PNG en /public. Mejor que cualquier imagen de stock." />
            </div>

            <h2>{{ ui().cases.stack }}</h2>
            <div class="tags">
              @for (s of c.stack; track s) { <span>{{ s }}</span> }
            </div>
          </div>
        </section>

        <nav class="case-foot">
          <a routerLink="/casos"><span class="lbl">←</span><span class="t">{{ ui().cases.back }}</span></a>
          @if (next(); as n) {
            <a [routerLink]="['/casos', n.id]" style="text-align: right">
              <span class="lbl">{{ ui().cases.next }} →</span><span class="t">{{ n.title }}</span>
            </a>
          }
        </nav>
      } @else {
        <div class="page-head">
          <h1 class="h-page">{{ ui().cases.notFound }}</h1>
          <br />
          <a class="link" routerLink="/casos">← {{ ui().cases.back }}</a>
        </div>
      }
    </div>
  `,
})
export class CaseStudyDetailComponent {
  private route = inject(ActivatedRoute);
  private language = inject(LanguageService);
  private content = inject(ContentService);
  private seo = inject(SeoService);

  readonly lang = this.language.currentLang;
  readonly ui = computed(() => UI[this.lang()]);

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
      this.seo.set({
        title: `${c.title} · ${this.tr(c.kind)}`,
        description: this.tr(c.summary),
        path: `/casos/${c.id}`,
        type: 'article',
      });
    });
  }
}
