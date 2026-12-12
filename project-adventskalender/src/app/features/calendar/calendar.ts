import { ChangeDetectionStrategy, Component, computed, inject, viewChild } from '@angular/core';

import { getQuestion } from '../../core/data/questions';
import type { DoorState } from '../../core/progress.service';
import { ProgressService } from '../../core/progress.service';
import { QuizDialog } from '../quiz/quiz-dialog';

type DoorShape = 'single' | 'wide' | 'tall' | 'big';

interface DoorLayout {
  readonly column: string;
  readonly row: string;
  readonly shape: DoorShape;
}

interface DoorView extends DoorLayout {
  readonly day: number;
  readonly state: DoorState;
  readonly rewardEmoji: string;
  readonly ariaLabel: string;
}

const DOOR_LAYOUT: readonly DoorLayout[] = [
  { column: '1', row: '1', shape: 'single' },
  { column: '2', row: '1', shape: 'single' },
  { column: '3', row: '1', shape: 'single' },
  { column: '4', row: '1', shape: 'single' },
  { column: '5', row: '1', shape: 'single' },
  { column: '1 / span 2', row: '2', shape: 'wide' },
  { column: '3 / span 2', row: '2', shape: 'wide' },
  { column: '5', row: '2', shape: 'single' },
  { column: '1', row: '3', shape: 'single' },
  { column: '2 / span 2', row: '3', shape: 'wide' },
  { column: '4 / span 2', row: '3', shape: 'wide' },
  { column: '1', row: '4', shape: 'single' },
  { column: '2', row: '4', shape: 'single' },
  { column: '3 / span 2', row: '4', shape: 'wide' },
  { column: '5', row: '4', shape: 'single' },
  { column: '1', row: '5', shape: 'single' },
  { column: '2', row: '5', shape: 'single' },
  { column: '3', row: '5', shape: 'single' },
  { column: '4', row: '5', shape: 'single' },
  { column: '5', row: '5', shape: 'single' },
  { column: '1', row: '6 / span 2', shape: 'tall' },
  { column: '2', row: '6 / span 2', shape: 'tall' },
  { column: '3', row: '6 / span 2', shape: 'tall' },
  { column: '4 / span 2', row: '6 / span 2', shape: 'big' },
];

@Component({
  selector: 'app-calendar',
  imports: [QuizDialog],
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Calendar {
  private readonly progress = inject(ProgressService);
  private readonly quizDialog = viewChild.required(QuizDialog);

  protected readonly doors = computed<readonly DoorView[]>(() =>
    DOOR_LAYOUT.map((layout, index) => {
      const day = index + 1;
      const state = this.progress.stateOf(day);
      const rewardEmoji = getQuestion(day)?.reward.emoji ?? '🎁';

      return {
        ...layout,
        day,
        state,
        rewardEmoji,
        ariaLabel: `Türchen ${day}: ${this.stateLabel(state)}`,
      };
    }),
  );

  protected openDoor(day: number): void {
    if (this.progress.stateOf(day) === 'locked') {
      return;
    }

    this.quizDialog().open(day);
  }

  protected focusNextDoor(day: number): void {
    if (day >= this.progress.totalDays) {
      return;
    }

    const nextDay = day + 1;

    setTimeout(() => {
      document.getElementById(`door-${nextDay}`)?.focus();
    }, 0);
  }

  private stateLabel(state: DoorState): string {
    switch (state) {
      case 'solved':
        return 'gelöst, Belohnung ansehen';
      case 'open':
        return 'offen, Aufgabe starten';
      case 'locked':
        return 'verriegelt';
    }
  }
}
