import { Injectable, computed, inject, signal } from '@angular/core';

import { TOTAL_DAYS } from './data/questions';
import { ClockService } from './clock.service';

export type DoorState = 'locked' | 'open' | 'solved';

interface StoredProgress {
  readonly version: 1;
  readonly solvedDays: readonly number[];
}

const STORAGE_PREFIX = 'adventskalender:v1:';

@Injectable({ providedIn: 'root' })
export class ProgressService {
  private readonly clock = inject(ClockService);

  // A running session stays bound to the season it started in. Without this,
  // solving just after New Year's midnight would write the old progress into
  // the new year's storage key.
  private readonly seasonYear = this.clock.year();

  private readonly solved = signal<readonly number[]>(this.readProgress());

  readonly solvedDays = this.solved.asReadonly();
  readonly solvedCount = computed(() => this.solved().length);
  readonly totalDays = TOTAL_DAYS;

  private readonly solvedLookup = computed(() => new Set(this.solved()));

  isSolved(day: number): boolean {
    return this.solvedLookup().has(day);
  }

  isUnlocked(day: number): boolean {
    if (!this.isValidDay(day)) {
      return false;
    }

    return day === 1 || this.isSolved(day - 1);
  }

  stateOf(day: number): DoorState {
    if (this.isSolved(day)) {
      return 'solved';
    }

    if (this.isUnlocked(day)) {
      return 'open';
    }

    return 'locked';
  }

  solve(day: number): boolean {
    if (!this.isValidDay(day) || this.isSolved(day) || !this.isUnlocked(day)) {
      return false;
    }

    const nextSolved = [...this.solved(), day];
    this.solved.set(nextSolved);
    this.persist(nextSolved);

    return true;
  }

  reset(): void {
    this.solved.set([]);

    try {
      localStorage.removeItem(this.storageKey());
    } catch {
      // Storage can be unavailable (private mode, browser policy). In-memory progress still resets.
    }
  }

  private isValidDay(day: number): boolean {
    return Number.isInteger(day) && day >= 1 && day <= TOTAL_DAYS;
  }

  private storageKey(): string {
    return `${STORAGE_PREFIX}${this.seasonYear}`;
  }

  private readProgress(): readonly number[] {
    let raw: string | null = null;

    try {
      raw = localStorage.getItem(this.storageKey());
    } catch {
      return [];
    }

    if (raw === null) {
      return [];
    }

    try {
      const parsed: unknown = JSON.parse(raw);

      if (
        typeof parsed !== 'object' ||
        parsed === null ||
        (parsed as StoredProgress).version !== 1 ||
        !Array.isArray((parsed as StoredProgress).solvedDays)
      ) {
        return [];
      }

      return sanitizeSolvedDays((parsed as StoredProgress).solvedDays);
    } catch {
      return [];
    }
  }

  private persist(solvedDays: readonly number[]): void {
    const payload: StoredProgress = { version: 1, solvedDays };

    try {
      localStorage.setItem(this.storageKey(), JSON.stringify(payload));
    } catch {
      // The game remains playable in memory even if persistence is unavailable.
    }
  }
}

/**
 * Only a contiguous run starting at day 1 is valid progress. Anything after the
 * first gap would leave the calendar in an impossible state, so it is dropped.
 */
function sanitizeSolvedDays(days: readonly unknown[]): readonly number[] {
  const validDays = new Set<number>();

  for (const day of days) {
    if (typeof day === 'number' && Number.isInteger(day) && day >= 1 && day <= TOTAL_DAYS) {
      validDays.add(day);
    }
  }

  const sortedDays = [...validDays].sort((a, b) => a - b);
  const contiguous: number[] = [];

  for (const day of sortedDays) {
    if (day !== contiguous.length + 1) {
      break;
    }

    contiguous.push(day);
  }

  return contiguous;
}
