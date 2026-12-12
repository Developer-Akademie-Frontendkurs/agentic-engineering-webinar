import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClockService } from '../../core/clock.service';
import { ProgressService } from '../../core/progress.service';
import { QuizDialog } from './quiz-dialog';

const clockStub: Pick<ClockService, 'now' | 'year'> = {
  now: () => new Date(2026, 11, 12),
  year: () => 2026,
};

function findButton(fixture: ComponentFixture<QuizDialog>, label: string): HTMLButtonElement {
  const buttons = Array.from(
    (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('button'),
  );
  const button = buttons.find((candidate) => candidate.textContent?.includes(label));

  if (!button) {
    throw new Error(`Button "${label}" not found.`);
  }

  return button;
}

describe('QuizDialog', () => {
  beforeEach(async () => {
    localStorage.clear();
    TestBed.resetTestingModule();

    await TestBed.configureTestingModule({
      imports: [QuizDialog],
      providers: [{ provide: ClockService, useValue: clockStub }],
    }).compileComponents();
  });

  function setup(): {
    fixture: ComponentFixture<QuizDialog>;
    progress: ProgressService;
  } {
    const fixture = TestBed.createComponent(QuizDialog);
    const progress = TestBed.inject(ProgressService);
    fixture.componentInstance.open(1);
    fixture.detectChanges();

    return { fixture, progress };
  }

  it('shows a friendly hint after the second wrong answer', () => {
    const { fixture, progress } = setup();
    const radios = (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLInputElement>(
      'input[type="radio"]',
    );

    radios[0]?.click();
    fixture.detectChanges();
    findButton(fixture, 'Antwort prüfen').click();
    fixture.detectChanges();

    expect(progress.isSolved(1)).toBe(false);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('nicht richtig');

    findButton(fixture, 'Antwort prüfen').click();
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Hinweis anzeigen');
    expect(progress.isSolved(1)).toBe(false);

    findButton(fixture, 'Hinweis anzeigen').click();
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'Sie hängt oft als kleine Kugel',
    );
  });

  it('marks the door as solved, reveals the reward and moves focus to the next action', async () => {
    const { fixture, progress } = setup();
    const radios = (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLInputElement>(
      'input[type="radio"]',
    );

    radios[1]?.click();
    fixture.detectChanges();
    findButton(fixture, 'Antwort prüfen').click();
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 20));

    expect(progress.isSolved(1)).toBe(true);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Geschafft!');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'Ein roter Schleifenstern',
    );
    expect(document.activeElement?.textContent).toContain('Weiter zu Türchen 2');
  });

  it('shows the reward when reopening a solved door', () => {
    const fixture = TestBed.createComponent(QuizDialog);
    const progress = TestBed.inject(ProgressService);
    progress.solve(1);

    fixture.componentInstance.open(1);
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Geschafft!');
    expect((fixture.nativeElement as HTMLElement).textContent).not.toContain('Antwort prüfen');
  });
});
