export const DATE_LOCK_DEFAULT = true;

function parseLocalDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value ?? '');
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(date.getTime()) ? null : date;
}

export function readDateSettings(search = window.location.search) {
  const params = new URLSearchParams(search);
  const lock = params.get('dateLock');
  const enabled = lock === 'on' ? true : lock === 'off' ? false : DATE_LOCK_DEFAULT;
  const today = parseLocalDate(params.get('today')) ?? new Date();
  return { enabled, today };
}

/**
 * Only December counts as the Advent season:
 * before the 1st: no doors, 1st-23rd: day-gated, 24th onwards: all doors open.
 * Any other month is off-season.
 */
export function getSeasonPhase(today) {
  const month = today.getMonth();
  const day = today.getDate();
  if (month === 11 && day >= 24) return { phase: 'allOpen', day };
  if (month === 11) return { phase: 'season', day };
  return { phase: 'offseason', day };
}
