import { CONFIG } from './config.js';
import { getSeasonYear } from './utils.js';

const memoryStore = new Map();
let useMemoryFallback = false;

export function getStorageKey(date = new Date()) {
  return `${CONFIG.storagePrefix}:${getSeasonYear(date)}`;
}

export function loadSolvedStages(date = new Date()) {
  const raw = readRaw(getStorageKey(date));

  if (raw === null) {
    return new Set();
  }

  try {
    const parsed = JSON.parse(raw);

    if (
      !parsed ||
      parsed.version !== CONFIG.schemaVersion ||
      !Array.isArray(parsed.solved)
    ) {
      clearProgress(date);
      return new Set();
    }

    const normalized = normalizeSolved(parsed.solved);
    const rawUniqueCount = new Set(parsed.solved).size;

    if (normalized.size !== rawUniqueCount) {
      saveSolvedStages(normalized, date);
    }

    return normalized;
  } catch {
    clearProgress(date);
    return new Set();
  }
}

export function saveSolvedStages(solved, date = new Date()) {
  const values = [...solved]
    .filter(
      (stage) =>
        Number.isInteger(stage) && stage >= 1 && stage <= CONFIG.totalStages,
    )
    .sort((first, second) => first - second);

  const payload = JSON.stringify({
    version: CONFIG.schemaVersion,
    solved: values,
    updatedAt: new Date().toISOString(),
  });

  writeRaw(getStorageKey(date), payload);
}

export function clearProgress(date = new Date()) {
  removeRaw(getStorageKey(date));
}

function normalizeSolved(values) {
  const valid = new Set(
    values.filter(
      (stage) =>
        Number.isInteger(stage) && stage >= 1 && stage <= CONFIG.totalStages,
    ),
  );
  const normalized = new Set();

  for (let stage = 1; stage <= CONFIG.totalStages; stage += 1) {
    if (!valid.has(stage)) {
      break;
    }
    normalized.add(stage);
  }

  return normalized;
}

function readRaw(key) {
  if (useMemoryFallback) {
    return memoryStore.get(key) ?? null;
  }

  try {
    return globalThis.localStorage.getItem(key);
  } catch {
    useMemoryFallback = true;
    return memoryStore.get(key) ?? null;
  }
}

function writeRaw(key, value) {
  if (useMemoryFallback) {
    memoryStore.set(key, value);
    return;
  }

  try {
    globalThis.localStorage.setItem(key, value);
  } catch {
    useMemoryFallback = true;
    memoryStore.set(key, value);
  }
}

function removeRaw(key) {
  if (useMemoryFallback) {
    memoryStore.delete(key);
    return;
  }

  try {
    globalThis.localStorage.removeItem(key);
  } catch {
    useMemoryFallback = true;
    memoryStore.delete(key);
  }
}
