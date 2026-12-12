import { getStateIcon, getStarIcon } from './icons.js';
import {
  formatStageNumber,
  getNextStageNumber,
  scrollBehavior,
} from './utils.js';

const STATE_LABELS = {
  locked: 'verriegelt',
  ready: 'bereit',
  solved: 'gezündet',
};

export function createBattery(container, stages, { onStageClick }) {
  const entries = new Map();
  const totalStages = stages.length;

  container.replaceChildren();
  container.classList.add('battery');
  container.setAttribute(
    'aria-label',
    `Feuerwerksbatterie mit ${totalStages} Stufen`,
  );

  for (const stage of stages) {
    const item = document.createElement('li');
    item.className = 'stage-item';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'stage';
    button.dataset.stage = String(stage.stage);
    button.disabled = true;

    if (stage.stage === totalStages) {
      button.classList.add('stage--finale');
    }

    const dot = document.createElement('span');
    dot.className = 'stage__dot';
    dot.setAttribute('aria-hidden', 'true');

    const number = document.createElement('span');
    number.className = 'stage__number';
    number.textContent = formatStageNumber(stage.stage);

    const body = document.createElement('span');
    body.className = 'stage__body';

    const label = document.createElement('span');
    label.className = 'stage__label';
    label.textContent = stage.fuseLabel;

    const stateLabel = document.createElement('span');
    stateLabel.className = 'stage__state';

    body.append(label, stateLabel);

    if (stage.stage === totalStages) {
      const badge = document.createElement('span');
      badge.className = 'stage__badge';
      badge.innerHTML = `${getStarIcon()}<span>Finale</span>`;
      body.append(badge);
    }

    const icon = document.createElement('span');
    icon.className = 'stage__icon';
    icon.setAttribute('aria-hidden', 'true');

    button.append(dot, number, body, icon);
    item.append(button);
    container.append(item);

    const entry = {
      stage,
      button,
      stateLabel,
      icon,
      state: 'locked',
    };

    button.addEventListener('click', () => {
      if (entry.state === 'ready') {
        onStageClick(stage);
      }
    });

    entries.set(stage.stage, entry);
  }

  function update(solved) {
    const nextStage = getNextStageNumber(solved, totalStages);

    for (const [stageNumber, entry] of entries) {
      const isSolved = solved.has(stageNumber);
      const isReady = stageNumber === nextStage;
      const state = isSolved ? 'solved' : isReady ? 'ready' : 'locked';
      const isFinale = stageNumber === totalStages;

      entry.state = state;
      entry.button.dataset.state = state;
      entry.button.disabled = state !== 'ready';
      entry.button.classList.toggle('stage--solved', state === 'solved');
      entry.button.classList.toggle('stage--ready', state === 'ready');
      entry.button.classList.toggle('stage--locked', state === 'locked');
      entry.stateLabel.textContent = STATE_LABELS[state];
      entry.icon.innerHTML = getStateIcon(state);

      const accessibleState =
        state === 'ready'
          ? `${STATE_LABELS[state]} — jetzt zünden`
          : STATE_LABELS[state];
      const finaleLabel = isFinale ? ', Finale' : '';
      entry.button.setAttribute(
        'aria-label',
        `Stufe ${stageNumber} von ${totalStages}, ${entry.stage.fuseLabel}${finaleLabel}, ${accessibleState}`,
      );

      if (state === 'ready') {
        entry.button.setAttribute('aria-current', 'step');
      } else {
        entry.button.removeAttribute('aria-current');
      }
    }
  }

  function focusStage(stageNumber) {
    const entry = entries.get(stageNumber);
    if (entry && !entry.button.disabled) {
      entry.button.focus({ preventScroll: true });
    }
  }

  function scrollToStage(stageNumber) {
    const entry = entries.get(stageNumber);
    if (!entry) {
      return;
    }

    entry.button.scrollIntoView({
      behavior: scrollBehavior(),
      block: 'center',
    });
  }

  return {
    update,
    focusStage,
    scrollToStage,
  };
}
