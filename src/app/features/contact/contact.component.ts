import { Component, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { ContentService } from '../../core/services/content.service';
import { SeoService } from '../../core/services/seo.service';
import { UI } from '../../core/i18n';
import { SITE, whatsappLink } from '../../core/site.config';
import { PendingComponent } from '../../shared/components/pending.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, PendingComponent],
  template: `
    <div class="wrap" style="padding-bottom: 96px">
      <header class="page-head">
        <span class="eyebrow">{{ ui().contact.eyebrow }}</span>
        <h1 class="h-page">{{ ui().contact.title }}</h1>
        <p class="lead">{{ ui().contact.lead }}</p>
      </header>

      <div class="contact-grid">
        <form class="form" (submit)="$event.preventDefault(); send('wa')">
          @if (service()) {
            <p class="ink2">{{ lang() === 'es' ? 'Servicio' : 'Service' }}: <b>{{ service() }}</b></p>
          }
          <div class="field">
            <label for="name">{{ ui().contact.name }}</label>
            <input id="name" name="name" [(ngModel)]="f.name" autocomplete="name" />
          </div>
          <div class="field">
            <label for="q1">1. {{ ui().contact.q1 }}</label>
            <input id="q1" name="q1" [(ngModel)]="f.q1" required />
          </div>
          <div class="field">
            <label for="q2">2. {{ ui().contact.q2 }}</label>
            <textarea id="q2" name="q2" [(ngModel)]="f.q2" required></textarea>
          </div>
          <div class="field">
            <label for="q3">3. {{ ui().contact.q3 }}</label>
            <textarea id="q3" name="q3" [(ngModel)]="f.q3"></textarea>
          </div>
          <div class="field">
            <label for="q4">4. {{ ui().contact.q4 }}</label>
            <input id="q4" name="q4" [(ngModel)]="f.q4" />
          </div>
          <div class="field">
            <label for="q5">5. {{ ui().contact.q5 }}</label>
            <select id="q5" name="q5" [(ngModel)]="f.q5">
              <option value=""></option>
              @for (b of ui().contact.budgets; track b) { <option [value]="b">{{ b }}</option> }
            </select>
          </div>
          <div class="btn-row">
            <button class="btn btn-solid" type="submit">{{ ui().contact.sendWa }} →</button>
            <button class="btn" type="button" (click)="send('mail')">{{ ui().contact.sendMail }}</button>
          </div>
          <p class="form-note">{{ ui().contact.note }}</p>
        </form>

        <aside>
          <span class="eyebrow">{{ ui().contact.directK }}</span>
          <div class="direct">
            <a [href]="agenda" target="_blank" rel="noopener"><span>{{ ui().contact.agenda }}</span><span class="k">{{ site.calUrl ? 'Cal.com' : 'WhatsApp' }} →</span></a>
            <a [href]="wa" target="_blank" rel="noopener"><span>WhatsApp</span><span class="k">{{ site.phoneDisplay }}</span></a>
            <a [href]="'mailto:' + site.email"><span>Email</span><span class="k">{{ site.email }}</span></a>
            <a [href]="site.linkedin" target="_blank" rel="noopener"><span>LinkedIn</span><span class="k">/in/byron-armijos</span></a>
          </div>
          @if (!site.calUrl) {
            <app-pending label="Agenda Cal.com" hint="Enlace para reservar el diagnóstico de 30 min." where="src/app/core/site.config.ts → calUrl" />
          }
          @if (site.email.endsWith('gmail.com')) {
            <app-pending label="Correo profesional" hint="Crea byron@enbyronment.dev (Cloudflare Email Routing o Zoho Mail gratis) y cámbialo en email. En una propuesta de varios miles de dólares, un gmail resta confianza." where="src/app/core/site.config.ts → email" />
          }

          <div style="margin-top: 48px">
            <span class="eyebrow">{{ ui().contact.recruiterK }}</span>
            <p class="ink2">{{ ui().contact.recruiterD }}</p>
            <p style="margin-top: 12px"><a class="link" [href]="site.cv" target="_blank" rel="noopener">CV (PDF) ↓</a></p>
          </div>
        </aside>
      </div>
    </div>
  `,
})
export class ContactComponent {
  private language = inject(LanguageService);
  private content = inject(ContentService);
  private seo = inject(SeoService);
  private route = inject(ActivatedRoute);

  readonly lang = this.language.currentLang;
  readonly ui = computed(() => UI[this.lang()]);
  readonly site = SITE;
  readonly wa = whatsappLink();
  readonly agenda = SITE.calUrl || whatsappLink('Hola Byron, quiero agendar un diagnóstico de 30 minutos.');

  private serviceId = signal(this.route.snapshot.queryParamMap.get('servicio'));
  readonly service = computed(() => {
    const s = this.content.services.find(x => x.id === this.serviceId());
    return s ? s.name[this.lang()] : '';
  });

  f = { name: '', q1: '', q2: '', q3: '', q4: '', q5: '' };

  constructor() {
    effect(() => {
      const es = this.lang() === 'es';
      this.seo.set({
        title: es ? 'Contacto y diagnóstico de 30 minutos' : 'Contact and 30-minute diagnosis',
        description: es
          ? 'Cuéntame qué proceso quieres mejorar. Respondo en menos de un día laborable por WhatsApp o correo.'
          : 'Tell me which process you want to improve. I reply within one working day via WhatsApp or email.',
        path: '/contacto',
      });
    });
  }

  private message(): string {
    const c = this.ui().contact;
    const lines = [
      c.msgIntro,
      this.f.name ? `${c.name}: ${this.f.name}` : '',
      this.service() ? `${this.lang() === 'es' ? 'Servicio' : 'Service'}: ${this.service()}` : '',
      '',
      `1. ${c.q1}\n${this.f.q1 || '-'}`,
      `2. ${c.q2}\n${this.f.q2 || '-'}`,
      `3. ${c.q3}\n${this.f.q3 || '-'}`,
      `4. ${c.q4}\n${this.f.q4 || '-'}`,
      `5. ${c.q5}\n${this.f.q5 || '-'}`,
    ];
    return lines.filter((l, i) => l !== '' || i === 3).join('\n');
  }

  send(channel: 'wa' | 'mail') {
    const body = this.message();
    const url =
      channel === 'wa'
        ? whatsappLink(body)
        : `mailto:${SITE.email}?subject=${encodeURIComponent(this.lang() === 'es' ? 'Consulta desde enbyronment.dev' : 'Enquiry from enbyronment.dev')}&body=${encodeURIComponent(body)}`;
    window.open(url, channel === 'wa' ? '_blank' : '_self');
  }
}
