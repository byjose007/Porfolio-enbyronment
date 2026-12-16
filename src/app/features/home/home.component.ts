import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { ContentService } from '../../core/services/content.service';
import { SeoService } from '../../core/services/seo.service';
import { UI } from '../../core/i18n';
import { SITE, whatsappLink } from '../../core/site.config';
import { BilingualList, BilingualText } from '../../core/models/portfolio.model';

@Component({
  selector: 'app-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <!-- Portada -->
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-text">
          <h1 class="hero-title">
            <span class="hello">{{ ui().hero.hello }}</span>
            {{ ui().hero.title }}
          </h1>
          <p class="hero-lead">{{ ui().hero.lead }}</p>

          <div class="actions">
            <a class="btn btn-primary" [href]="wa()" target="_blank" rel="noopener">
              <svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 15.8V5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5v6.2a1.5 1.5 0 0 1-1.5 1.5H7.2L4 15.8Z" /><path d="M7 8.2h6M7 10.6h4" /></svg>
              {{ ui().hero.whatsapp }}
            </a>
            <a class="btn" [href]="site.cv" download>
              <svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v10M5.5 8.8 10 13.2l4.5-4.4M4 16.5h12" /></svg>
              {{ ui().hero.cv }}
            </a>
          </div>
        </div>

        <figure class="hero-photo">
          <picture>
            <source srcset="byron-portada.avif" type="image/avif" />
            <source srcset="byron-portada.webp" type="image/webp" />
            <img src="byron-portada.png" width="764" height="1024" [alt]="ui().hero.photoAlt" fetchpriority="high" decoding="async" />
          </picture>
        </figure>

        <dl class="spec" [attr.aria-label]="ui().hero.specLabel">
          @for (row of ui().hero.spec; track row.k) {
            <div class="spec-row"><dt>{{ row.k }}</dt><dd>{{ row.v }}</dd></div>
          }
        </dl>
      </div>
    </section>

    <!-- Servicios -->
    <section class="sec" id="servicios" aria-labelledby="t-servicios">
      <div class="wrap">
        <div class="sec-head">
          <h2 id="t-servicios">{{ ui().services.title }}</h2>
          <p>{{ ui().services.intro }}</p>
        </div>

        <div class="svc-list">
          @for (s of content.services; track s.id; let i = $index) {
            <details class="svc" [open]="i === 0">
              <summary>
                <span class="svc-name">{{ tr(s.name) }}</span>
                <span class="svc-promise">{{ tr(s.promise) }}</span>
                <svg class="svc-toggle" viewBox="0 0 20 20" aria-hidden="true"><path class="h" d="M4 10h12" /><path class="v" d="M10 4v12" /></svg>
              </summary>
              <div class="svc-body">
                <dl class="svc-facts">
                  <div><dt>{{ ui().services.problem }}</dt><dd>{{ tr(s.problem) }}</dd></div>
                  <div><dt>{{ ui().services.forWhom }}</dt><dd>{{ tr(s.forWhom) }}</dd></div>
                  <div><dt>{{ ui().services.timeline }}</dt><dd>{{ tr(s.timeline) }}</dd></div>
                </dl>
                <div class="svc-includes">
                  <h3>{{ ui().services.includes }}</h3>
                  <ul>
                    @for (item of list(s.includes); track item) { <li>{{ item }}</li> }
                  </ul>
                  <a class="link" [href]="ask(s.name)" target="_blank" rel="noopener">
                    {{ ui().services.ask }}
                    <svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5.5l4.5 4.5-4.5 4.5" /></svg>
                  </a>
                </div>
              </div>
            </details>
          }
        </div>

        <p class="also">
          <b>{{ ui().services.alsoT }}:</b>
          @for (o of content.otherServices; track o.name.es; let last = $last) {
            {{ tr(o.name) }}{{ last ? '.' : ' · ' }}
          }
        </p>
      </div>
    </section>

    <!-- Proyectos -->
    <section class="sec" id="proyectos" aria-labelledby="t-proyectos">
      <div class="wrap">
        <div class="sec-head">
          <h2 id="t-proyectos">{{ ui().cases.title }}</h2>
          <p>{{ ui().cases.intro }}</p>
        </div>

        <ul class="case-list">
          @for (c of content.cases; track c.id) {
            <li>
              <a class="case-row" [routerLink]="['/casos', c.id]">
                <span class="case-title">{{ c.title }}</span>
                <span class="case-meta">{{ tr(c.client) }} · <span class="nowrap">{{ c.year }}</span></span>
                <span class="case-sum">{{ tr(c.summary) }}</span>
                <span class="case-go">
                  {{ ui().cases.read }}
                  <svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5.5l4.5 4.5-4.5 4.5" /></svg>
                </span>
              </a>
            </li>
          }
        </ul>
      </div>
    </section>

    <!-- Sobre mí -->
    <section class="sec" id="sobre-mi" aria-labelledby="t-sobre">
      <div class="wrap about-grid">
        <div class="about-text">
          <h2 id="t-sobre">{{ ui().about.title }}</h2>
          @for (p of ui().about.body; track $index) { <p>{{ p }}</p> }
          <a class="btn" [href]="site.cv" download>
            <svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v10M5.5 8.8 10 13.2l4.5-4.4M4 16.5h12" /></svg>
            {{ ui().about.cv }}
          </a>
        </div>

        <div class="about-data">
          <h3>{{ ui().about.profileT }}</h3>
          <dl class="career">
            @for (row of ui().about.profile; track row.k) {
              <div class="career-row"><dt>{{ row.k }}</dt><dd>{{ row.v }}</dd></div>
            }
          </dl>

          <h3>{{ ui().about.stackT }}</h3>
          <dl class="career">
            @for (g of content.stack; track g.group.es) {
              <div class="career-row"><dt>{{ tr(g.group) }}</dt><dd>{{ g.items.join(' · ') }}</dd></div>
            }
          </dl>

          <h3>{{ ui().about.careerT }}</h3>
          <dl class="career">
            @for (e of content.experiences; track e.company) {
              <div class="career-row">
                <dt>{{ e.period.replace(' — ', '–') }}</dt>
                <dd>
                  <b>{{ e.company }}</b>@if (e.companySub) {<span> · {{ e.companySub }}</span>}
                  <small>{{ tr(e.role) }}. {{ tr(e.description) }}</small>
                </dd>
              </div>
            }
          </dl>

        </div>
      </div>
    </section>

    <!-- Cómo trabajamos -->
    <section class="sec sec-steps" aria-labelledby="t-proceso">
      <div class="wrap">
        <h2 id="t-proceso">{{ ui().process.title }}</h2>
        <ol class="steps">
          @for (s of ui().process.steps; track s.t; let i = $index) {
            <li><span class="step-no" aria-hidden="true">{{ i + 1 }}</span><h3>{{ s.t }}</h3><p>{{ s.d }}</p></li>
          }
        </ol>
      </div>
    </section>

    <!-- Contacto -->
    <section class="sec contact" id="contacto" aria-labelledby="t-contacto">
      <div class="wrap contact-grid">
        <div>
          <h2 id="t-contacto" class="contact-title">{{ ui().contact.title }}</h2>
          <p class="contact-body">{{ ui().contact.body }}</p>
          <a class="btn btn-primary" [href]="wa()" target="_blank" rel="noopener">
            <svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 15.8V5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5v6.2a1.5 1.5 0 0 1-1.5 1.5H7.2L4 15.8Z" /><path d="M7 8.2h6M7 10.6h4" /></svg>
            {{ ui().hero.whatsapp }}
          </a>
        </div>
        <dl class="contact-list">
          <div class="spec-row"><dt>WhatsApp</dt><dd><a [href]="wa()" target="_blank" rel="noopener">{{ site.phoneDisplay }}</a></dd></div>
          <div class="spec-row"><dt>{{ ui().contact.email }}</dt><dd><a [href]="'mailto:' + site.email">{{ site.email }}</a></dd></div>
          <div class="spec-row"><dt>LinkedIn</dt><dd><a [href]="site.linkedin" target="_blank" rel="noopener">byron-armijos</a></dd></div>
          <div class="spec-row"><dt>GitHub</dt><dd><a [href]="site.github" target="_blank" rel="noopener">byjose007</a></dd></div>
        </dl>
      </div>
    </section>
  `,
})
export class HomeComponent {
  private language = inject(LanguageService);
  private seo = inject(SeoService);
  readonly content = inject(ContentService);
  readonly site = SITE;

  readonly lang = this.language.currentLang;
  readonly ui = computed(() => UI[this.lang()]);
  readonly wa = computed(() => whatsappLink(this.ui().contact.waText));

  tr = (t: BilingualText) => t[this.lang()];
  list = (l: BilingualList) => l[this.lang()];
  ask = (name: BilingualText) => whatsappLink(this.ui().services.askText + this.tr(name));

  constructor() {
    effect(() => {
      const ui = this.ui();
      this.seo.set({
        title: ui.seoTitle,
        description: `${ui.hero.title} ${ui.hero.lead}`,
        path: '/',
      });
    });
  }
}
