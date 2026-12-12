import { getSeasonPhase } from './dateLock.js';

export const TOTAL_DAYS = 24;

export function normalizeDays(days) {
  if (!Array.isArray(days)) return [];
  const unique = new Set(
    days.filter((day) => Number.isInteger(day) && day >= 1 && day <= TOTAL_DAYS),
  );
  return [...unique].sort((a, b) => a - b);
}

export function unionDays(first, second) {
  return normalizeDays([...normalizeDays(first), ...normalizeDays(second)]);
}

export function createLayout() {
  const days = Array.from({ length: TOTAL_DAYS }, (_, index) => index + 1);
  for (let index = days.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [days[index], days[swapIndex]] = [days[swapIndex], days[index]];
  }
  return days;
}

export function isValidLayout(layout) {
  return Array.isArray(layout)
    && layout.length === TOTAL_DAYS
    && new Set(layout).size === TOTAL_DAYS
    && layout.every((day) => Number.isInteger(day) && day >= 1 && day <= TOTAL_DAYS);
}

export function nextOpenDay(solvedDays) {
  const solved = new Set(normalizeDays(solvedDays));
  for (let day = 1; day <= TOTAL_DAYS; day += 1) {
    if (!solved.has(day)) return day;
  }
  return null;
}

export function markSolved(solvedDays, day) {
  return unionDays(solvedDays, [day]);
}

export function isComplete(solvedDays) {
  return normalizeDays(solvedDays).length === TOTAL_DAYS;
}

export function allUnsolvedDays(solvedDays) {
  const solved = new Set(normalizeDays(solvedDays));
  return Array.from({ length: TOTAL_DAYS }, (_, index) => index + 1)
    .filter((day) => !solved.has(day));
}

/**
 * Days the player may open right now, given the solved days and the date settings.
 * Date lock off: plain sequential unlocking.
 * Date lock on: day-gated until the 23rd, all open from the 24th, nothing off-season.
 */
export function computeOpenDays(solvedDays, dateSettings) {
  if (!dateSettings.enabled) {
    const next = nextOpenDay(solvedDays);
    return next === null ? [] : [next];
  }

  const season = getSeasonPhase(dateSettings.today);
  if (season.phase === 'offseason') return [];
  if (season.phase === 'allOpen') return allUnsolvedDays(solvedDays);

  const next = nextOpenDay(solvedDays);
  return next !== null && next <= season.day ? [next] : [];
}

export function normalizeAnswer(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isCorrectTextAnswer(input, expected) {
  return normalizeAnswer(input) === normalizeAnswer(expected);
}
