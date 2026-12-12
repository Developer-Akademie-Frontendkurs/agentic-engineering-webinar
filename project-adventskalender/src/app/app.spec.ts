import { TestBed } from '@angular/core/testing';

import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    TestBed.resetTestingModule();

    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('renders the calendar with 24 doors', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const doors = compiled.querySelectorAll<HTMLButtonElement>('.door');

    expect(compiled.querySelector('h1')?.textContent).toContain('Adventskalender');
    expect(doors).toHaveLength(24);
    expect(compiled.querySelector('.progress-pill')?.textContent).toContain('0');
  });

  it('keeps every door but the first locked on a fresh calendar', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const doors = (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('.door');

    expect(doors[0]?.disabled).toBe(false);
    expect(doors[0]?.getAttribute('aria-label')).toContain('offen');

    for (let index = 1; index < doors.length; index += 1) {
      expect(doors[index]?.disabled).toBe(true);
      expect(doors[index]?.getAttribute('aria-label')).toContain('verriegelt');
    }
  });
});
