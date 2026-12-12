import { TestBed } from '@angular/core/testing';

import { ClockService } from './clock.service';
import { ProgressService } from './progress.service';

const YEAR = 2026;
const STORAGE_KEY = `adventskalender:v1:${YEAR}`;

const clockStub: Pick<ClockService, 'now' | 'year'> = {
  now: () => new Date(2026, 11, 12),
  year: () => YEAR,
};

function configureTestBed(): void {
  TestBed.configureTestingModule({
    providers: [{ provide: ClockService, useValue: clockStub }],
  });
}

function createService(): ProgressService {
  configureTestBed();
  return TestBed.inject(ProgressService);
}

describe('ProgressService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  it('starts with only the first door open', () => {
    const service = createService();

    expect(service.solvedCount()).toBe(0);
    expect(service.stateOf(1)).toBe('open');
    expect(service.stateOf(2)).toBe('locked');
    expect(service.stateOf(24)).toBe('locked');
  });

  it('unlocks the next door only after solving the current one', () => {
    const service = createService();

    expect(service.solve(2)).toBe(false);
    expect(service.solve(1)).toBe(true);

    expect(service.isSolved(1)).toBe(true);
    expect(service.stateOf(1)).toBe('solved');
    expect(service.stateOf(2)).toBe('open');
    expect(service.stateOf(3)).toBe('locked');
  });

  it('persists solved doors under the season-scoped key', () => {
    const service = createService();

    service.solve(1);
    service.solve(2);

    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as {
      version: number;
      solvedDays: number[];
    };

    expect(stored).toEqual({ version: 1, solvedDays: [1, 2] });
  });

  it('restores progress after a reload', () => {
    const first = createService();
    first.solve(1);
    first.solve(2);

    TestBed.resetTestingModule();
    const second = createService();

    expect(second.solvedDays()).toEqual([1, 2]);
    expect(second.stateOf(3)).toBe('open');
  });

  it('keeps a session bound to the year it started in', () => {
    let currentYear = 2026;
    const mutableClock: Pick<ClockService, 'now' | 'year'> = {
      now: () => new Date(currentYear, 11, 31),
      year: () => currentYear,
    };

    TestBed.configureTestingModule({
      providers: [{ provide: ClockService, useValue: mutableClock }],
    });
    const service = TestBed.inject(ProgressService);

    service.solve(1);
    currentYear = 2027;
    service.solve(2);

    expect(localStorage.getItem('adventskalender:v1:2026')).toContain(
      '"solvedDays":[1,2]',
    );
    expect(localStorage.getItem('adventskalender:v1:2027')).toBeNull();
  });

  it('allows working through all 24 doors in order', () => {
    const service = createService();

    for (let day = 1; day <= 24; day += 1) {
      expect(service.solve(day)).toBe(true);
    }

    expect(service.solvedCount()).toBe(24);
    expect(service.stateOf(24)).toBe('solved');
    expect(service.solve(25)).toBe(false);
  });

  it('ignores corrupt stored data', () => {
    localStorage.setItem(STORAGE_KEY, '{not valid json');
    const service = createService();

    expect(service.solvedDays()).toEqual([]);
    expect(service.stateOf(1)).toBe('open');
  });

  it('drops progress after the first gap', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: 1, solvedDays: [1, 2, 4, 5] }),
    );

    const service = createService();

    expect(service.solvedDays()).toEqual([1, 2]);
    expect(service.stateOf(3)).toBe('open');
    expect(service.stateOf(4)).toBe('locked');
  });

  it('removes persisted progress on reset', () => {
    const service = createService();
    service.solve(1);

    service.reset();

    expect(service.solvedDays()).toEqual([]);
    expect(service.stateOf(1)).toBe('open');
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });
});
