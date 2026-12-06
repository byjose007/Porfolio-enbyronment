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
  selector: 'app-profile',
  standalone: true,
  imports: [RouterLink, PendingComponent],
  template: `
    <div class="wrap">
      <header class="page-head">
        <span class="eyebrow">{{ ui().profile.eyebrow }}</span>
        <h1 class="h-page">{{ ui().profile.title }}</h1>
      </header>

      <div class="profile-top">
        <div>
          <p class="lead">{{ ui().profile.summary }}</p>
          <div class="btn-row" style="margin-top: 32px">
            <a class="btn btn-solid" [href]="site.cv" target="_blank" rel="noopener">{{ ui().profile.cv }} ↓</a>
            <a class="btn" [href]="agenda" target="_blank" rel="noopener">{{ ui().profile.interview }}</a>
          </div>
          <app-pending
            label="CV actualizado"
            hint="El PDF actual se titula FRONTEND. Sube un CV de «Senior Full-Stack Engineer · Applied AI» (idealmente uno en español y otro en inglés) a /public y cambia la ruta en cv."
            where="src/app/core/site.config.ts → cv" />
          @if (!site.calUrl) {
            <app-pending label="Agenda de entrevista" hint="Enlace de Cal.com para entrevistas de 30 min. Mientras tanto este botón abre WhatsApp." where="src/app/core/site.config.ts → calUrl" />
          }
        </div>
        <div>
          <span class="eyebrow">{{ ui().profile.factsK }}</span>
          <dl class="kv">
            @for (f of ui().profile.facts; track f.k; let i = $index) {
              <div>
                <dt>{{ f.k }}</dt>
                <dd [class.status]="i === 0">{{ i === 2 ? site.timezone : f.v }}</dd>
              </div>
            }
            <div><dt>Email</dt><dd><a class="link" [href]="'mailto:' + site.email">{{ site.email }}</a></dd></div>
            <div><dt>LinkedIn</dt><dd><a class="link" [href]="site.linkedin" target="_blank" rel="noopener">/in/byron-armijos</a></dd></div>
            <div><dt>GitHub</dt><dd><a class="link" [href]="site.github" target="_blank" rel="noopener">byjose007</a></dd></div>
          </dl>
        </div>
      </div>
    </div>

    <section class="sec" style="margin-top: 72px; border-top: 1px solid var(--rule)">
      <div class="wrap">
        <span class="eyebrow">{{ ui().profile.stackK }}</span>
        <div class="stack-grid">
          @for (g of stack; track g.group.es) {
            <div>
              <h3>{{ tr(g.group) }}</h3>
              <ul>
                @for (item of g.items; track item) { <li>{{ item }}</li> }
              </ul>
            </div>
          }
        </div>
      </div>
    </section>

    <section class="sec">
      <div class="wrap">
        <span class="eyebrow">{{ ui().profile.expK }}</span>
        <ol class="timeline">
          @for (e of experiences; track e.company) {
            <li>
              <span class="y">{{ e.period }}</span>
              <div>
                <h3>{{ e.company }}</h3>
                <div class="co">{{ tr(e.role) }}@if (e.companySub) { · {{ e.companySub }} }</div>
                <p>{{ tr(e.description) }}</p>
              </div>
            </li>
          }
        </ol>
      </div>
    </section>

    <section class="sec">
      <div class="wrap">
        <div class="sec-head">
          <span class="eyebrow" style="margin: 0">{{ ui().profile.otherK }}</span>
          <a class="link" routerLink="/casos">{{ ui().home.casesAll }} →</a>
        </div>
        <div class="other-grid">
          @for (w of otherWork; track w.title) {
            <div>
              <h3>{{ w.title }} <span class="muted" style="font-family: var(--sans); font-size: 14px">· {{ tr(w.client) }}</span></h3>
              <p>{{ tr(w.line) }}</p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class ProfileComponent {
  private language = inject(LanguageService);
  private content = inject(ContentService);
  private seo = inject(SeoService);

  readonly lang = this.language.currentLang;
  readonly ui = computed(() => UI[this.lang()]);
  readonly site = SITE;
  readonly stack = this.content.stack;
  readonly experiences = this.content.experiences;
  readonly otherWork = this.content.otherWork;
  readonly agenda = SITE.calUrl || whatsappLink('Hola Byron, me gustaría agendar una entrevista.');

  tr = (t: BilingualText) => t[this.lang()];

  constructor() {
    effect(() => {
      const es = this.lang() === 'es';
      this.seo.set({
        title: es ? 'Perfil y CV: ingeniero full-stack senior' : 'Profile and CV: senior full-stack engineer',
        description: es
          ? 'Angular, NestJS y Python. Más de diez años en aviación, banca, oncología y seguros. Disponible para remoto.'
          : 'Angular, NestJS and Python. Over ten years in aviation, banking, oncology and insurance. Available for remote work.',
        path: '/perfil',
      });
    });
  }
}
