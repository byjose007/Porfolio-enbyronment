import { Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PendingComponent } from '../../shared/components/pending.component';
import { LanguageService } from '../../core/services/language.service';
import { ContentService } from '../../core/services/content.service';
import { SeoService } from '../../core/services/seo.service';
import { UI } from '../../core/i18n';
import { BilingualList, BilingualText } from '../../core/models/portfolio.model';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink, PendingComponent],
  template: `
    <div class="wrap">
      <header class="page-head">
        <span class="eyebrow">{{ ui().services.eyebrow }}</span>
        <h1 class="h-page">{{ ui().services.title }}</h1>
        <p class="lead">{{ ui().services.lead }}</p>
      </header>

      @for (s of services; track s.id; let i = $index) {
        <article class="svc" [id]="s.id">
          <span class="no">{{ '0' + (i + 1) }}</span>
          <div>
            <h2>{{ tr(s.name) }}</h2>
            <p class="promise">{{ tr(s.promise) }}</p>
            @if (s.id === 'whatsapp') {
              <app-pending
                label="Vídeo demo (60–90 s)"
                hint="Grabación del asistente agendando una cita en un negocio ficticio (reutilizando Vetia). Sube el vídeo (YouTube/Vimeo o MP4 en /public) y sustituye este recuadro por el reproductor."
                where="src/app/features/services/services.component.ts" />
            }
            @if (s.id === 'automatizacion') {
              <app-pending
                label="Ejemplo real"
                hint="Un antes/después de un proceso automatizado: cuántas horas a la semana llevaba y cuántas lleva ahora. Añádelo cuando cierres el primer sprint."
                where="src/app/features/services/services.component.ts" />
            }

            <div class="svc-grid">
              <div>
                <span class="lbl">{{ ui().services.problem }}</span>
                <p>{{ tr(s.problem) }}</p>
                <br />
                <span class="lbl">{{ ui().services.includes }}</span>
                <ul>
                  @for (item of list(s.includes); track item) {
                    <li>{{ item }}</li>
                  }
                </ul>
              </div>
              <div class="facts">
                <div>
                  <span class="lbl">{{ ui().services.forWhom }}</span>
                  <p>{{ tr(s.forWhom) }}</p>
                </div>
                <div>
                  <span class="lbl">{{ ui().services.timeline }}</span>
                  <p>{{ tr(s.timeline) }}</p>
                </div>
                <div>
                  <span class="lbl">{{ ui().services.price }}</span>
                  <div class="price">{{ tr(s.price) }}</div>
                  @if (s.priceNote) {
                    <small>{{ tr(s.priceNote) }}</small>
                  }
                </div>
                <div>
                  <a class="btn" routerLink="/contacto" [queryParams]="{ servicio: s.id }">
                    {{ ui().services.cta }} <span class="arrow">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </article>
      }
    </div>

    <section class="sec">
      <div class="wrap">
        <span class="eyebrow">{{ ui().services.processK }}</span>
        <ol class="steps">
          @for (p of ui().services.process; track p.t) {
            <li><b>{{ p.t }}</b><span>{{ p.d }}</span></li>
          }
        </ol>
      </div>
    </section>

    <section class="sec">
      <div class="wrap">
        <div class="sec-head">
          <div>
            <span class="eyebrow">{{ ui().services.otherK }}</span>
            <p class="ink2">{{ ui().services.otherD }}</p>
          </div>
        </div>
        <div class="other-grid">
          @for (o of others; track o.name.es) {
            <div>
              <h3>{{ tr(o.name) }}</h3>
              <p>{{ tr(o.line) }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <section class="sec-tight" style="padding-bottom: 96px">
      <div class="wrap">
        <div class="aside-note">
          <div>
            <span class="eyebrow">{{ ui().services.capacityK }}</span>
            <h3>{{ ui().services.capacityT }}</h3>
          </div>
          <div>
            <p>{{ ui().services.capacityD }}</p>
            <br />
            <a class="link" routerLink="/casos">{{ ui().home.casesAll }} →</a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ServicesComponent {
  private language = inject(LanguageService);
  private content = inject(ContentService);
  private seo = inject(SeoService);

  readonly lang = this.language.currentLang;
  readonly ui = computed(() => UI[this.lang()]);
  readonly services = this.content.services;
  readonly others = this.content.otherServices;

  tr = (t: BilingualText) => t[this.lang()];
  list = (l: BilingualList) => l[this.lang()];

  constructor() {
    effect(() => {
      const es = this.lang() === 'es';
      this.seo.set({
        title: es ? 'Servicios: automatización e IA para pymes' : 'Services: automation and AI for small businesses',
        description: es
          ? 'Asistente de WhatsApp con IA, sprint de automatización de 2 semanas y modernización de Angular. Alcance, plazo y precio de partida.'
          : 'AI assistant for WhatsApp, two-week automation sprint and Angular modernisation. Scope, timeline and starting price.',
        path: '/servicios',
      });
    });
  }
}
