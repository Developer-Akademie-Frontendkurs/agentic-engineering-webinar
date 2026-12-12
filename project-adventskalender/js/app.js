import { loadQuestions, loadProgress, saveProgress } from './api.js';
import { readLocalState, writeLocalState } from './storage.js';
import { getSeasonPhase, readDateSettings } from './dateLock.js';
import {
  computeOpenDays,
  createLayout,
  isComplete,
  isValidLayout,
  markSolved,
  normalizeDays,
  unionDays,
} from './state.js';
import {
  initUi,
  renderCalendar,
  showBanner,
  hideBanner,
  setStatus,
  showLoadError,
  hideLoadError,
  celebrate,
  focusDoor,
} from './ui.js';

const PROGRESS_ID = '1';

let questions = [];
let state = { solvedDays: [], layout: [] };
let openDays = [];
let online = true;
let booting = false;
let persistQueue = Promise.resolve();

const dateSettings = readDateSettings();
const retryButton = document.getElementById('retry-button');

async function boot() {
  if (booting) return;
  booting = true;
  hideLoadError();

  try {
    questions = await loadQuestions();
    state = await resolveState();
    openDays = computeOpenDays(state.solvedDays, dateSettings);
    renderCalendar(state, questions, openDays, { animateEntrance: true });
    showLoadBanner();
    if (!online) {
      setStatus('Offline – Fortschritt wird beim nächsten Start abgeglichen.');
    }
    registerServiceWorker();
  } catch (error) {
    console.error(error);
    showLoadError(error.message ?? 'Die Aufgaben konnten nicht geladen werden.');
  } finally {
    booting = false;
  }
}

function showLoadBanner() {
  if (isComplete(state.solvedDays)) {
    showBanner('Alle Türchen gelöst 🎄');
    return;
  }
  if (dateSettings.enabled && getSeasonPhase(dateSettings.today).phase === 'allOpen') {
    showBanner('Ab heute sind alle Türchen offen.');
    return;
  }
  if (openDays.length === 1) {
    showBanner(`Türchen ${openDays[0]} ist jetzt offen – hier geht's weiter!`, openDays[0]);
    return;
  }
  showBanner('Heute ist kein Türchen dran.');
}

async function resolveState() {
  const local = readLocalState();
  const localSolved = local?.solvedDays ?? [];
  const localLayout = isValidLayout(local?.layout) ? local.layout : createLayout();

  let server = null;
  let serverReachable = true;
  try {
    server = await loadProgress();
  } catch {
    serverReachable = false;
  }

  if (!serverReachable) {
    online = false;
    const offlineState = {
      solvedDays: normalizeDays(localSolved),
      layout: localLayout,
    };
    writeLocalState(offlineState);
    return offlineState;
  }

  online = true;
  const merged = {
    solvedDays: unionDays(server?.solvedDays, localSolved),
    layout: isValidLayout(server?.layout) ? server.layout : localLayout,
  };
  writeLocalState(merged);

  if (!server || !sameProgress(server, merged)) {
    try {
      await saveProgress({
        id: PROGRESS_ID,
        solvedDays: merged.solvedDays,
        layout: merged.layout,
        updatedAt: new Date().toISOString(),
      });
    } catch {
      online = false;
    }
  }

  return merged;
}

function sameProgress(server, merged) {
  const serverSolved = unionDays(server.solvedDays);
  const sameDays = serverSolved.length === merged.solvedDays.length
    && serverSolved.every((day, index) => day === merged.solvedDays[index]);
  const sameLayout = isValidLayout(server.layout)
    && server.layout.length === merged.layout.length
    && server.layout.every((day, index) => day === merged.layout[index]);
  return sameDays && sameLayout;
}

function handleSolved(day) {
  state = { ...state, solvedDays: markSolved(state.solvedDays, day) };
  writeLocalState(state);
  openDays = computeOpenDays(state.solvedDays, dateSettings);
  renderCalendar(state, questions, openDays, { justSolvedDay: day });
  hideBanner();
  focusDoor(day, { scroll: false });
  celebrate(day);
  persist();
}

function handleReset() {
  state = { ...state, solvedDays: [] };
  writeLocalState(state);
  openDays = computeOpenDays(state.solvedDays, dateSettings);
  renderCalendar(state, questions, openDays, { animateEntrance: true });
  hideBanner();
  persist();
}

function persist() {
  const snapshot = {
    id: PROGRESS_ID,
    solvedDays: [...state.solvedDays],
    layout: [...state.layout],
    updatedAt: new Date().toISOString(),
  };

  persistQueue = persistQueue
    .catch(() => {})
    .then(() => saveProgress(snapshot))
    .then(() => {
      if (!online) {
        online = true;
        setStatus('');
      }
    })
    .catch(() => {
      online = false;
      setStatus('Offline – Fortschritt wird beim nächsten Start abgeglichen.');
    });

  return persistQueue;
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || !location.protocol.startsWith('http')) return;
  navigator.serviceWorker.register('/sw.js').catch((error) => {
    console.info('Service Worker konnte nicht registriert werden.', error);
  });
}

initUi({ onSolved: handleSolved, onReset: handleReset });
retryButton.addEventListener('click', boot);
boot();
