import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';

import { ProgressService } from './core/progress.service';
import { Calendar } from './features/calendar/calendar';

interface Snowflake {
  readonly left: number;
  readonly delay: number;
  readonly duration: number;
  readonly size: number;
  readonly drift: number;
}

@Component({
  selector: 'app-root',
  imports: [Calendar],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly progress = inject(ProgressService);

  private readonly resetDialogRef =
    viewChild.required<ElementRef<HTMLDialogElement>>('resetDialogRef');
  private readonly cancelButtonRef =
    viewChild.required<ElementRef<HTMLButtonElement>>('cancelButtonRef');

  protected readonly snowflakes: readonly Snowflake[] = Array.from({ length: 12 }, (_, index) => ({
    left: (index * 37 + 13) % 100,
    delay: (index * 1.3) % 12,
    duration: 11 + (index % 5) * 2.4,
    size: 4 + (index % 4) * 2,
    drift: index % 2 === 0 ? 1 : -1,
  }));

  protected openReset(): void {
    const dialog = this.resetDialogRef().nativeElement;

    if (!dialog.open) {
      dialog.showModal();
    }

    this.cancelButtonRef().nativeElement.focus();
  }

  protected closeReset(): void {
    const dialog = this.resetDialogRef().nativeElement;

    if (dialog.open) {
      dialog.close();
    }
  }

  protected onResetCancel(event: Event): void {
    event.preventDefault();
    this.closeReset();
  }

  protected confirmReset(): void {
    this.progress.reset();
    this.closeReset();

    setTimeout(() => {
      document.getElementById('door-1')?.focus();
    }, 0);
  }
}
