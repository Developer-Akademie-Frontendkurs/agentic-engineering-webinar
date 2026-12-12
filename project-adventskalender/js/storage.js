const STATE_KEY = 'advent-calendar-state-v1';

export function readLocalState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STATE_KEY) ?? 'null');
    if (!parsed || !Array.isArray(parsed.solvedDays)) return null;
    return {
      solvedDays: parsed.solvedDays,
      layout: Array.isArray(parsed.layout) ? parsed.layout : [],
    };
  } catch {
    return null;
  }
}

export function writeLocalState(state) {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify({
      solvedDays: state.solvedDays,
      layout: state.layout,
    }));
  } catch {
    // Storage can be unavailable (private mode, quota). The game still works
    // for the current session, it just will not survive a reload.
  }
}
