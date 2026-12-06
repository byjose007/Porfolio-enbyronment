import { Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PendingComponent } from '../../shared/components/pending.component';
import { LanguageService } from '../../core/services/language.service';
import { ContentService } from '../../core/services/content.service';
import { SeoService } from '../../core/services/seo.service';
import { UI } from '../../core/i18n';
import { SITE, whatsappLink } from '../../core/site.config';
import { BilingualText } from '../../core/models/portfolio.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, PendingComponent],
  template: `
    <div class="wrap">
      <section class="hero">
        <div>
          <span class="eyebrow">{{ ui().home.eyebrow }}</span>
          <h1 class="display">{{ ui().home.title }}</h1>
          <p class="lead">{{ ui().home.lead }}</p>
        </div>
        <figure class="portrait">
          <img src="profile-photo.png" alt="Byron Armijos" width="560" height="560" fetchpriority="high" />
          <figcaption>{{ ui().home.photoCaption }}</figcaption>
        </figure>
      </section>

      <nav class="paths" aria-label="Elige tu camino">
        <a class="path" routerLink="/perfil">
          <span class="k">{{ ui().home.pathHireK }}</span>
          <span class="t">{{ ui().home.pathHireT }} <span class="arrow">→</span></span>
          <p class="d">{{ ui().home.pathHireD }}</p>
        </a>
        <a class="path" routerLink="/servicios">
          <span class="k">{{ ui().home.pathBizK }}</span>
          <span class="t">{{ ui().home.pathBizT }} <span class="arrow">→</span></span>
          <p class="d">{{ ui().home.pathBizD }}</p>
        </a>
      </nav>

      <div class="sectors">
        <span class="k">{{ ui().home.sectorsK }}</span>
        <span class="n">Vueling</span>
        <span class="n">Banco BCI</span>
        <span class="n">Pegasi</span>
        <span class="n">Mutua Madrileña</span>
      </div>
    </div>

    <section class="sec" style="border-top: 1px solid var(--rule)">
      <div class="wrap principle">
        <div>
          <span class="eyebrow">{{ ui().home.principleK }}</span>
          <blockquote>{{ ui().home.principle }}</blockquote>
        </div>
        <div>
          <p>{{ ui().home.principleBody }}</p>
          <div class="diffs">
            @for (d of ui().home.diffs; track d.t) {
              <div><b>{{ d.t }}</b><span>{{ d.d }}</span></div>
            }
          </div>
        </div>
      </div>
    </section>

    <section class="sec">
      <div class="wrap">
        <div class="sec-head">
          <div>
            <span class="eyebrow">{{ ui().home.casesK }}</span>
            <h2 class="h-sec">{{ ui().home.casesT }}</h2>
          </div>
          <a class="link" routerLink="/casos">{{ ui().home.casesAll }}</a>
        </div>
        <ol class="case-list">
          @for (c of cases; track c.id; let i = $index) {
            <li>
              <a class="case-row" [routerLink]="['/casos', c.id]">
                <span class="no">{{ '0' + (i + 1) }}</span>
                <div>
                  <h3>{{ c.title }}</h3>
                  <span class="kind">{{ tr(c.kind) }}</span>
                </div>
                <p>{{ tr(c.summary) }}</p>
                <span class="go">{{ ui().cases.read }} <span class="arrow">→</span></span>
              </a>
            </li>
          }
        </ol>
      </div>
    </section>

    <section class="sec">
      <div class="wrap">
        <span class="eyebrow">{{ lang() === 'es' ? 'Lo que dicen' : 'What clients say' }}</span>
        <app-pending
          label="Testimonios"
          hint="1 a 3 citas cortas de clientes o compañeros (1–2 frases), con nombre, cargo y empresa. Pídelas al entregar cada proyecto (veterinaria, Villozam, RapiRaptor) o en LinkedIn a excompañeros de Vueling/Nisum. Cuando las tengas, esta sección se convierte en un bloque de citas."
          where="src/app/features/home/home.component.ts" />
      </div>
    </section>

    <section class="sec">
      <div class="wrap">
        <div class="sec-head">
          <div>
            <span class="eyebrow">{{ ui().home.notesK }}</span>
            <h2 class="h-sec">{{ ui().home.notesT }}</h2>
          </div>
        </div>
        <ul class="note-list">
          @for (n of notes; track n.id) {
            <li>
              <a [routerLink]="['/notas', n.slug]">
                <span class="d">{{ n.date }}</span>
                <span class="t">{{ tr(n.title) }}</span>
                <span class="r">{{ tr(n.readTime) }}</span>
              </a>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="closing">
      <div class="wrap">
        <h2>{{ ui().home.closingT }}</h2>
        <p>{{ ui().home.closingD }}</p>
        <div class="btn-row">
          <a class="btn btn-solid" routerLink="/contacto">{{ ui().home.closingCta }} <span class="arrow">→</span></a>
          <a class="link" [href]="wa" target="_blank" rel="noopener">{{ ui().home.closingAlt }}</a>
        </div>
        @if (!site.calUrl) {
          <app-pending
            label="Agenda Cal.com"
            hint="Crea un evento de 30 min en Cal.com («Diagnóstico» para clientes y «Entrevista» para reclutadores) y pega el enlace en calUrl. Mientras tanto, los botones de agenda abren WhatsApp."
            where="src/app/core/site.config.ts → calUrl" />
        }
      </div>
    </section>
  `,
})
export class HomeComponent {
  private language = inject(LanguageService);
  private content = inject(ContentService);
  private seo = inject(SeoService);

  readonly lang = this.language.currentLang;
  readonly ui = computed(() => UI[this.lang()]);
  readonly cases = this.content.cases;
  readonly notes = this.content.technicalNotes;
  readonly wa = whatsappLink();
  readonly site = SITE;

  tr = (t: BilingualText) => t[this.lang()];

  constructor() {
    effect(() => {
      const es = this.lang() === 'es';
      this.seo.set({
        title: es
          ? 'Byron Armijos — Ingeniero full-stack senior · IA aplicada'
          : 'Byron Armijos — Senior full-stack engineer · Applied AI',
        description: es
          ? 'Ingeniero full-stack senior especializado en IA aplicada y automatización de operaciones. Más de diez años en aviación, banca, salud y seguros.'
          : 'Senior full-stack engineer focused on applied AI and operations automation. Over ten years in aviation, banking, healthcare and insurance.',
        path: '/',
      });
    });
  }
}
