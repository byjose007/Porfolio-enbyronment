import { Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { ContentService } from '../../core/services/content.service';
import { SeoService } from '../../core/services/seo.service';
import { UI } from '../../core/i18n';
import { BilingualText } from '../../core/models/portfolio.model';

@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="wrap" style="padding-bottom: 96px">
      <header class="page-head">
        <span class="eyebrow">{{ ui().home.notesK }}</span>
        <h1 class="h-page">{{ ui().home.notesT }}</h1>
      </header>
      <ul class="note-list">
        @for (n of notes; track n.id) {
          <li>
            <a [routerLink]="['/notas', n.slug]">
              <span class="d">{{ n.date }}</span>
              <span class="t">{{ tr(n.title) }}<br /><span class="ink2" style="font-family: var(--sans); font-size: 15px">{{ tr(n.excerpt) }}</span></span>
              <span class="r">{{ tr(n.readTime) }}</span>
            </a>
          </li>
        }
      </ul>
    </div>
  `,
})
export class NotesComponent {
  private language = inject(LanguageService);
  private content = inject(ContentService);
  private seo = inject(SeoService);

  readonly lang = this.language.currentLang;
  readonly ui = computed(() => UI[this.lang()]);
  readonly notes = this.content.technicalNotes;
  tr = (t: BilingualText) => t[this.lang()];

  constructor() {
    effect(() => {
      const es = this.lang() === 'es';
      this.seo.set({
        title: es ? 'Notas' : 'Notes',
        description: es ? 'Notas sobre Angular, arquitectura frontend e IA aplicada.' : 'Notes on Angular, frontend architecture and applied AI.',
        path: '/notas',
      });
    });
  }
}
