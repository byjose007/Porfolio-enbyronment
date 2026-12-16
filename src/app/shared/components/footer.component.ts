import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { UI } from '../../core/i18n';

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="site-foot">
      <div class="wrap">© {{ year }} Byron Armijos · {{ ui().footer.made }}</div>
    </footer>
  `,
})
export class FooterComponent {
  private language = inject(LanguageService);
  readonly ui = computed(() => UI[this.language.currentLang()]);
  readonly year = new Date().getFullYear();
}
