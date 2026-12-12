import { loadQuestions, loadProgress, saveProgress } from './api.js';
import { readLocalState, writeLocalState } from './storage.js';
import {
  createLayout,
  isValidLayout,
  markSolved,
  nextOpenDay,
  normalizeDays,
  unionDays,
} from './state.js';
import {
  initUi,
  renderCalendar,
  showBanner,
  focusBanner,
  hideBanner,
  setStatus,
  showLoadError,
  hideLoadError,
  celebrate,
} from './ui.js';

const PROGRESS_ID = '1';

let questions = [];
let state = { solvedDays: [], layout: [] };
let online = true;
let booting = false;
let persistQueue = Promise.resolve();

const retryButton = document.getElementById('retry-button');

async function boot() {
  if (booting) return;
  booting = true;
  hideLoadError();

  try {
    questions = await loadQuestions();
    state = await resolveState();
    renderCalendar(state, questions, null, true);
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
  renderCalendar(state, questions, day);
  celebrate(day);
  showBanner(nextOpenDay(state.solvedDays));
  focusBanner();
  persist();
}

function handleReset() {
  state = { ...state, solvedDays: [] };
  writeLocalState(state);
  renderCalendar(state, questions, null, true);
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
