export function getSeasonYear(date = new Date()) {
  const month = date.getMonth();
  return month === 0 ? date.getFullYear() - 1 : date.getFullYear();
}

export function getNextStageNumber(solved, total) {
  for (let stage = 1; stage <= total; stage += 1) {
    if (!solved.has(stage)) {
      return stage;
    }
  }
  return null;
}

export function isAllSolved(solved, total) {
  return solved.size >= total;
}

export function formatStageNumber(stage) {
  return String(stage).padStart(2, '0');
}

export function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

export function scrollBehavior() {
  return prefersReducedMotion() ? 'auto' : 'smooth';
}
