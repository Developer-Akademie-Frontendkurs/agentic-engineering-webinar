import { loadStages } from './data.js';
import { createBattery } from './battery.js';
import { createQuiz } from './quiz.js';
import {
  clearProgress,
  loadSolvedStages,
  saveSolvedStages,
} from './storage.js';
import {
  getNextStageNumber,
  isAllSolved,
} from './utils.js';

const dom = {
  subtitle: document.getElementById('subtitle'),
  progress: document.getElementById('progress'),
  progressFill: document.getElementById('progress-fill'),
  progressText: document.getElementById('progress-text'),
  finaleButton: document.getElementById('finale-button'),
  resetButton: document.getElementById('reset-button'),
  floatingStatus: document.getElementById('floating-status'),
  floatingProgress: document.getElementById('floating-progress'),
  loadingState: document.getElementById('loading-state'),
  errorState: document.getElementById('error-state'),
  retryButton: document.getElementById('retry-button'),
  batteryShell: document.getElementById('battery-shell'),
  battery: document.getElementById('battery'),
  quizDialog: document.getElementById('quiz-dialog'),
  quizEyebrow: document.getElementById('quiz-eyebrow'),
  quizTitle: document.getElementById('quiz-title'),
  quizQuestion: document.getElementById('quiz-question'),
  quizOptions: document.getElementById('quiz-options'),
  quizFeedback: document.getElementById('quiz-feedback'),
  quizContinue: document.getElementById('quiz-continue'),
  quizClose: document.getElementById('quiz-close'),
  confirmDialog: document.getElementById('confirm-dialog'),
  confirmCancel: document.getElementById('confirm-cancel'),
  confirmReset: document.getElementById('confirm-reset'),
  completionDialog: document.getElementById('completion-dialog'),
  completionClose: document.getElementById('completion-close'),
  completionReset: document.getElementById('completion-reset'),
  announcer: document.getElementById('sr-announcer'),
};

let stages = [];
let solved = new Set();
let battery = null;
let quiz = null;
let announceTimer = null;
let resetOpener = dom.resetButton;

async function init() {
  dom.retryButton.addEventListener('click', () => window.location.reload());

  try {
    stages = await loadStages();
    solved = loadSolvedStages();

    battery = createBattery(dom.battery, stages, {
      onStageClick: openQuiz,
    });

    quiz = createQuiz({
      dialog: dom.quizDialog,
      totalStages: stages.length,
      elements: {
        eyebrow: dom.quizEyebrow,
        title: dom.quizTitle,
        question: dom.quizQuestion,
        options: dom.quizOptions,
        feedback: dom.quizFeedback,
        continueButton: dom.quizContinue,
        closeButton: dom.quizClose,
      },
      onSolved: handleSolved,
      onClose: handleQuizClose,
    });

    setupControls();
    dom.loadingState.hidden = true;
    dom.batteryShell.hidden = false;
    refreshUI();

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (isAllSolved(solved, stages.length)) {
          battery.scrollToStage(stages.length);
          return;
        }

        const nextStage = getNextStageNumber(solved, stages.length);
        if (nextStage) {
          battery.scrollToStage(nextStage);
        }
      });
    });
  } catch (error) {
    console.error(error);
    dom.loadingState.hidden = true;
    dom.errorState.hidden = false;
  }
}

function setupControls() {
  dom.resetButton.addEventListener('click', () => openResetConfirm(dom.resetButton));
  dom.finaleButton.addEventListener('click', openCompletion);

  if ('IntersectionObserver' in window) {
    const headerObserver = new IntersectionObserver(
      ([entry]) => {
        dom.floatingStatus.hidden = entry.isIntersecting;
      },
      { rootMargin: '-40px 0px 0px 0px', threshold: 0 },
    );
    headerObserver.observe(document.querySelector('.app-header'));
  }

  dom.confirmCancel.addEventListener('click', () => dom.confirmDialog.close());
  dom.confirmReset.addEventListener('click', resetGame);
  dom.confirmDialog.addEventListener('close', () => {
    if (dom.confirmDialog.returnValue === 'reset') {
      return;
    }

    if (
      resetOpener?.isConnected &&
      !resetOpener.closest('dialog:not([open])')
    ) {
      resetOpener.focus({ preventScroll: true });
      return;
    }

    if (isAllSolved(solved, stages.length)) {
      dom.finaleButton.focus({ preventScroll: true });
      return;
    }

    const nextStage = getNextStageNumber(solved, stages.length);
    if (nextStage) {
      battery.focusStage(nextStage);
    }
  });

  dom.completionClose.addEventListener('click', () => {
    dom.completionDialog.close();
  });
  dom.completionReset.addEventListener('click', () => {
    dom.completionDialog.close();
    openResetConfirm(dom.completionReset);
  });
  dom.completionDialog.addEventListener('close', () => {
    if (isAllSolved(solved, stages.length)) {
      dom.finaleButton.focus({ preventScroll: true });
    }
  });
}

function refreshUI() {
  const total = stages.length;
  const count = solved.size;

  battery.update(solved);

  dom.progress.setAttribute('aria-valuemax', String(total));
  dom.progress.setAttribute('aria-valuenow', String(count));
  dom.progress.setAttribute(
    'aria-label',
    `Fortschritt: ${count} von ${total} Stufen gezündet`,
  );
  dom.progressFill.style.width = `${(count / total) * 100}%`;
  dom.progressText.textContent = `${count} / ${total} gezündet`;
  dom.floatingProgress.textContent = `${count} / ${total}`;
  dom.batteryShell.style.setProperty('--progress', String(count / total));

  const complete = isAllSolved(solved, total);
  dom.finaleButton.hidden = !complete;
  dom.subtitle.textContent = complete
    ? 'Die Batterie ist komplett gezündet.'
    : 'Zünde Lunte für Lunte bis zum Finale.';
}

function openQuiz(stage) {
  quiz?.open(stage);
}

function handleSolved(stage) {
  solved.add(stage.stage);
  saveSolvedStages(solved);
  refreshUI();

  const nextStage = getNextStageNumber(solved, stages.length);
  announce(
    nextStage
      ? `Stufe ${stage.stage} gezündet. Stufe ${nextStage} ist jetzt bereit.`
      : 'Alle 12 Stufen sind gezündet. Die Batterie ist komplett.',
  );
}

function handleQuizClose(stage, wasSolved) {
  if (!wasSolved) {
    battery.focusStage(stage.stage);
    return;
  }

  if (isAllSolved(solved, stages.length)) {
    openCompletion();
    return;
  }

  const nextStage = getNextStageNumber(solved, stages.length);
  if (nextStage) {
    battery.focusStage(nextStage);
    battery.scrollToStage(nextStage);
  }
}

function openResetConfirm(opener = dom.resetButton) {
  resetOpener = opener;
  dom.confirmDialog.returnValue = '';

  if (!dom.confirmDialog.open) {
    dom.confirmDialog.showModal();
  }

  requestAnimationFrame(() => {
    dom.confirmCancel.focus();
  });
}

function resetGame() {
  dom.confirmDialog.returnValue = 'reset';
  clearProgress();
  solved = new Set();
  refreshUI();

  if (dom.confirmDialog.open) {
    dom.confirmDialog.close();
  }
  if (dom.completionDialog.open) {
    dom.completionDialog.close();
  }

  const firstStage = getNextStageNumber(solved, stages.length);
  if (firstStage) {
    battery.focusStage(firstStage);
    battery.scrollToStage(firstStage);
  }

  announce('Neues Spiel. Die Batterie beginnt wieder bei Stufe 1.');
}

function openCompletion() {
  if (!dom.completionDialog.open) {
    dom.completionDialog.showModal();
  }
}

function announce(message) {
  window.clearTimeout(announceTimer);
  dom.announcer.textContent = '';
  announceTimer = window.setTimeout(() => {
    dom.announcer.textContent = message;
  }, 60);
}

init();
