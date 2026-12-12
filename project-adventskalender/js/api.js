const QUESTIONS_URL = '/questions';
const FALLBACK_QUESTIONS_URL = '/data/questions.fallback.json';
const PROGRESS_URL = '/progress/1';
const QUESTIONS_CACHE_KEY = 'advent-calendar-questions-v1';

function isValidQuestion(question) {
  return Boolean(question)
    && Number.isInteger(question.day)
    && question.type === 'mc'
    && typeof question.question === 'string'
    && Array.isArray(question.options)
    && question.options.length >= 2
    && Number.isInteger(question.correctIndex)
    && question.correctIndex >= 0
    && question.correctIndex < question.options.length;
}

function isValidQuestionSet(data) {
  return Array.isArray(data)
    && data.length === 24
    && data.every(isValidQuestion)
    && new Set(data.map((question) => question.day)).size === 24;
}

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: { Accept: 'application/json' },
    cache: 'no-store',
  });
  if (!response.ok) {
    throw new Error(`${url} antwortet mit HTTP ${response.status}`);
  }
  return response.json();
}

export async function loadQuestions() {
  for (const url of [QUESTIONS_URL, FALLBACK_QUESTIONS_URL]) {
    try {
      const data = await fetchJson(url);
      if (isValidQuestionSet(data)) {
        try {
          localStorage.setItem(QUESTIONS_CACHE_KEY, JSON.stringify(data));
        } catch {
          // A full or blocked storage must not discard otherwise valid questions.
        }
        return data.sort((a, b) => a.day - b.day);
      }
    } catch (error) {
      console.info(`Aufgabenquelle nicht verfügbar: ${url}`, error);
    }
  }

  try {
    const cached = JSON.parse(localStorage.getItem(QUESTIONS_CACHE_KEY) ?? 'null');
    if (isValidQuestionSet(cached)) {
      return cached.sort((a, b) => a.day - b.day);
    }
  } catch {
    // Fall through to the error below.
  }

  throw new Error('Die Aufgaben konnten nicht geladen werden. Bitte den Server starten und erneut versuchen.');
}

export async function loadProgress() {
  const response = await fetch(PROGRESS_URL, {
    headers: { Accept: 'application/json' },
    cache: 'no-store',
  });
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`Fortschritt konnte nicht geladen werden (HTTP ${response.status}).`);
  }
  return response.json();
}

export async function saveProgress(progress) {
  const body = JSON.stringify(progress);
  const options = {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body,
  };

  const response = await fetch(PROGRESS_URL, options);
  if (response.ok) return response.json();

  if (response.status === 404) {
    throw new Error('Der Fortschritt-Datensatz fehlt in data/db.json (progress/1).');
  }

  throw new Error(`Fortschritt konnte nicht gespeichert werden (HTTP ${response.status}).`);
}
