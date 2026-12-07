import { DOCUMENT } from '@angular/common';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import {
  categories,
  client,
  companies,
  companyIds,
  corporateProjects,
  professionalExperience,
  projectFilters,
  type ProjectFilter,
} from './corporate-projects';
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
  protected readonly client = client;
  protected readonly companies = companies;
  protected readonly experienceOrder = [...companyIds].reverse();
  protected readonly experiences = computed(() => professionalExperience[this.language()]);
  protected readonly projectFilters = projectFilters;
  protected readonly activeFilter = signal<ProjectFilter>('all');
  protected readonly projectTotals = {
    all: corporateProjects.length,
    ...Object.fromEntries(
      companyIds.map((company) => [
        company,
        corporateProjects.filter((project) => project.company === company).length,
      ]),
    ),
    ...Object.fromEntries(
      categories.map((category) => [
        category,
        corporateProjects.filter((project) => project.category === category).length,
      ]),
    ),
  } as Record<ProjectFilter, number>;
  protected readonly projectGroups = computed(() => {
    const filter = this.activeFilter();
    const visible = corporateProjects.filter(
      (project) => filter === 'all' || filter === project.category || filter === project.company,
    );

    return companyIds
      .map((company) => ({
        company,
        categories: categories
          .map((category) => ({
            category,
            projects: visible.filter(
              (project) => project.company === company && project.category === category,
            ),
          }))
          .filter((group) => group.projects.length > 0),
      }))
      .filter((group) => group.categories.length > 0);
  });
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
