import { DOCUMENT } from '@angular/common';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import {
  certifications,
  Language,
  portfolioContent,
  profile,
  skillGroups,
} from './portfolio-content';
import { PortfolioSection } from './portfolio-section';

type Theme = 'light' | 'dark';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PortfolioSection],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  protected readonly language = signal<Language>(
    this.readPreference('language') === 'en' ? 'en' : 'pt',
  );
  protected readonly theme = signal<Theme>(this.initialTheme());
  protected readonly copy = computed(() => portfolioContent[this.language()]);
  protected readonly profile = profile;
  protected readonly skillGroups = skillGroups;
  protected readonly certifications = certifications;
  protected readonly navigation = ['sobre', 'experiencia', 'competencias', 'projetos', 'contato'];

  constructor() {
    effect(() => {
      const copy = this.copy();
      this.document.documentElement.lang = copy.language;
      this.title.setTitle(copy.title);
      this.meta.updateTag({ name: 'description', content: copy.description });
      this.meta.updateTag({ property: 'og:title', content: copy.title });
      this.meta.updateTag({ property: 'og:description', content: copy.description });
      this.meta.updateTag({
        property: 'og:locale',
        content: this.language() === 'pt' ? 'pt_BR' : 'en_US',
      });
    });

    effect(() => {
      this.document.documentElement.dataset['theme'] = this.theme();
    });
  }

  protected toggleLanguage(): void {
    this.language.update((language) => (language === 'pt' ? 'en' : 'pt'));
    this.savePreference('language', this.language());
  }

  protected toggleTheme(): void {
    this.theme.update((theme) => (theme === 'dark' ? 'light' : 'dark'));
    this.savePreference('theme', this.theme());
  }

  private initialTheme(): Theme {
    const saved = this.readPreference('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return this.document.defaultView?.matchMedia?.('(prefers-color-scheme: light)').matches
      ? 'light'
      : 'dark';
  }

  private readPreference(key: string): string | null {
    try {
      return this.document.defaultView?.localStorage.getItem('portfolio-' + key) ?? null;
    } catch {
      return null;
    }
  }

  private savePreference(key: string, value: string): void {
    try {
      this.document.defaultView?.localStorage.setItem('portfolio-' + key, value);
    } catch {
      // The current selection still works when storage is unavailable.
    }
  }
}
