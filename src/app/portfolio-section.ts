import { Component, input } from '@angular/core';

@Component({
  selector: 'app-portfolio-section',
  standalone: true,
  host: { '[attr.id]': 'sectionId()' },
  template: `
    <section [attr.aria-labelledby]="sectionId() + '-heading'">
      <h2 [id]="sectionId() + '-heading'">{{ heading() }}</h2>
      <ng-content />
    </section>
  `,
  styles: `
    :host {
      display: block;
      scroll-margin-top: var(--anchor-offset);
    }
    section {
      padding-block: clamp(2.5rem, 6vw, 5rem);
      border-top: 1px solid var(--line);
    }
    h2 {
      font-size: clamp(1.8rem, 4vw, 3rem);
      letter-spacing: -0.045em;
      margin: 0 0 1.5rem;
    }
  `,
})
export class PortfolioSection {
  readonly sectionId = input.required<string>();
  readonly heading = input.required<string>();
}
