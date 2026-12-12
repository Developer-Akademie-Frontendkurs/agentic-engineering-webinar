import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';

import { getQuestion } from '../../core/data/questions';
import type { McQuestion, Question, Reward } from '../../core/models/question';
import { ProgressService } from '../../core/progress.service';

@Component({
  selector: 'app-quiz-dialog',
  templateUrl: './quiz-dialog.html',
  styleUrl: './quiz-dialog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuizDialog {
  private readonly progress = inject(ProgressService);
  private readonly dialogRef = viewChild.required<ElementRef<HTMLDialogElement>>('dialogRef');
  private readonly continueButtonRef = viewChild<ElementRef<HTMLButtonElement>>('continueButton');
  private readonly closeRewardButtonRef =
    viewChild<ElementRef<HTMLButtonElement>>('closeRewardButton');

  readonly continueRequested = output<number>();

  protected readonly totalDays = this.progress.totalDays;
  protected readonly day = signal<number | null>(null);
  protected readonly selectedIndex = signal<number | null>(null);
  protected readonly attempts = signal(0);
  protected readonly hintAvailable = signal(false);
  protected readonly hintVisible = signal(false);
  protected readonly statusMessage = signal('');
  protected readonly announcement = signal('');
  protected readonly shaking = signal(false);

  protected readonly question = computed<Question | null>(() => {
    const day = this.day();

    return day === null ? null : (getQuestion(day) ?? null);
  });

  protected readonly mcQuestion = computed<McQuestion | null>(() => {
    const question = this.question();

    return question?.type === 'mc' ? question : null;
  });

  protected readonly reward = computed<Reward | null>(() => this.question()?.reward ?? null);

  protected readonly isSolved = computed(() => {
    const day = this.day();

    return day !== null && this.progress.isSolved(day);
  });

  open(day: number): void {
    this.day.set(day);
    this.selectedIndex.set(null);
    this.attempts.set(0);
    this.hintAvailable.set(false);
    this.hintVisible.set(false);
    this.statusMessage.set('');
    this.announcement.set('');
    this.shaking.set(false);

    const dialog = this.dialogRef().nativeElement;

    if (!dialog.open) {
      dialog.showModal();
    }
  }

  close(): void {
    const dialog = this.dialogRef().nativeElement;

    if (dialog.open) {
      dialog.close();
    }

    this.day.set(null);
  }

  protected selectOption(index: number): void {
    this.selectedIndex.set(index);
    this.statusMessage.set('');
  }

  protected submit(): void {
    const question = this.mcQuestion();
    const selected = this.selectedIndex();
    const day = this.day();

    if (question === null || selected === null || day === null) {
      return;
    }

    if (selected === question.correctIndex) {
      if (this.progress.solve(day)) {
        this.statusMessage.set('');
        this.announcement.set(`Türchen ${day} gelöst. ${question.reward.text}`);
        this.focusRewardAction();
      }

      return;
    }

    const nextAttempt = this.attempts() + 1;
    this.attempts.set(nextAttempt);

    if (nextAttempt >= 2 && !this.hintVisible()) {
      this.hintAvailable.set(true);
    }

    const message =
      nextAttempt === 1
        ? 'Das war leider nicht richtig. Versuch es noch einmal!'
        : this.hintVisible()
          ? `Noch nicht ganz. Versuch ${nextAttempt} – schau dir den Hinweis noch einmal an.`
          : `Noch nicht ganz. Versuch ${nextAttempt}. Du kannst dir jetzt einen Hinweis anzeigen lassen.`;

    this.statusMessage.set(message);
    this.announcement.set(message);
    this.triggerShake();
  }

  protected showHint(): void {
    const question = this.mcQuestion();

    if (question === null) {
      return;
    }

    this.hintVisible.set(true);
    this.hintAvailable.set(false);
    this.announcement.set(`Hinweis: ${question.hint}`);
  }

  protected continueToNextDay(): void {
    const day = this.day();
    this.close();

    if (day !== null && day < this.progress.totalDays) {
      this.continueRequested.emit(day);
    }
  }

  protected onCancel(event: Event): void {
    event.preventDefault();
    this.close();
  }

  private focusRewardAction(): void {
    setTimeout(() => {
      const target =
        this.continueButtonRef()?.nativeElement ?? this.closeRewardButtonRef()?.nativeElement;
      target?.focus();
    }, 0);
  }

  private triggerShake(): void {
    this.shaking.set(true);

    setTimeout(() => {
      this.shaking.set(false);
    }, 450);
  }
}
