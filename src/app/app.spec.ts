import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the portfolio heading', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Getulio Figueira Camelo');
  });

  it('should filter all seven corporate projects by category and company', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const filters = compiled.querySelectorAll<HTMLButtonElement>('.project-filters button');
    const expectedProjects = [
      ['EMED', 'SGPS', 'CEOM', 'SPOT', 'ZXI4', 'Contentores', 'SIGECON'],
      ['EMED', 'SGPS', 'CEOM', 'SPOT', 'ZXI4'],
      ['Contentores'],
      ['SIGECON'],
      ['EMED', 'SGPS', 'CEOM', 'SPOT', 'ZXI4', 'Contentores'],
      ['SIGECON'],
    ];

    expect(filters.length).toBe(expectedProjects.length);
    for (const [index, filter] of Array.from(filters).entries()) {
      filter.click();
      await fixture.whenStable();

      expect(filter.getAttribute('aria-pressed')).toBe('true');
      const names = compiled.querySelectorAll('.project-card h5 span:last-child');
      expect(Array.from(names, (name) => name.textContent?.trim())).toEqual(
        expectedProjects[index],
      );
    }
  });
});
