export const GAME_CONFIG = {
  collect: {
    durationMs: 15000,
    spawnIntervalMs: 1250,
    targetLifetimeMs: 1200,
    maxSpawns: 12,
    minScore: 8,
  },
  shooter: {
    durationMs: 20000,
    spawnIntervalMs: 800,
    targetLifetimeMs: 1500,
    maxSpawns: Number.POSITIVE_INFINITY,
    minScore: 8,
  },
};

export function gameConfigFor(type) {
  return GAME_CONFIG[type] ?? null;
}

export function createRealScheduler() {
  const timeouts = new Set();
  const intervals = new Set();

  return {
    after(ms, callback) {
      const id = setTimeout(() => {
        timeouts.delete(id);
        callback();
      }, ms);
      timeouts.add(id);
      return id;
    },
    every(ms, callback) {
      const id = setInterval(callback, ms);
      intervals.add(id);
      return id;
    },
    stop() {
      for (const id of timeouts) clearTimeout(id);
      for (const id of intervals) clearInterval(id);
      timeouts.clear();
      intervals.clear();
    },
  };
}

export function createMiniGame({
  durationMs,
  spawnIntervalMs,
  targetLifetimeMs,
  maxSpawns = Number.POSITIVE_INFINITY,
  minScore,
  onSpawn,
  onRemove,
  onStats,
  onFinish,
  now = () => Date.now(),
  scheduler = createRealScheduler(),
}) {
  const startedAt = now();
  const pending = new Set();
  let score = 0;
  let spawns = 0;
  let ended = false;

  function emitStats() {
    onStats?.({
      score,
      remainingMs: Math.max(0, durationMs - (now() - startedAt)),
    });
  }

  function finish(success) {
    if (ended) return;
    ended = true;
    scheduler.stop();
    pending.clear();
    onFinish?.({ score, success });
  }

  function spawn() {
    if (ended || spawns >= maxSpawns) return;
    spawns += 1;
    const id = spawns;
    pending.add(id);
    onSpawn?.(id);
    scheduler.after(targetLifetimeMs, () => {
      if (!pending.has(id)) return;
      pending.delete(id);
      onRemove?.(id);
      emitStats();
    });
  }

  scheduler.after(0, () => {
    spawn();
    emitStats();
  });
  scheduler.every(spawnIntervalMs, spawn);
  scheduler.after(durationMs, () => finish(score >= minScore));
  scheduler.every(250, emitStats);

  return {
    hit(id) {
      if (ended || !pending.has(id)) return;
      pending.delete(id);
      score += 1;
      onRemove?.(id);
      emitStats();
      if (score >= minScore) finish(true);
    },
    stop() {
      if (ended) return;
      ended = true;
      scheduler.stop();
      pending.clear();
    },
  };
}
