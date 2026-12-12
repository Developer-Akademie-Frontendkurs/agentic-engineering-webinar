import { CONFIG } from './config.js';

const SUPPORTED_TYPES = new Set(['mc']);

export async function loadStages(url = './data/stages.json') {
  const response = await fetch(url, { cache: 'no-store' });

  if (!response.ok) {
    throw new Error(`Stufen konnten nicht geladen werden (HTTP ${response.status}).`);
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('Die Stufen-Datei ist kein gültiges JSON.');
  }

  validateStages(data);
  return data.slice().sort((first, second) => first.stage - second.stage);
}

export function validateStages(data) {
  if (!Array.isArray(data)) {
    throw new Error('Stufen-Daten müssen ein Array sein.');
  }

  if (data.length !== CONFIG.totalStages) {
    throw new Error(`Es müssen genau ${CONFIG.totalStages} Stufen vorhanden sein.`);
  }

  const seenStages = new Set();

  for (const stage of data) {
    if (!stage || typeof stage !== 'object') {
      throw new Error('Ungültiger Stufen-Eintrag.');
    }

    if (
      !Number.isInteger(stage.stage) ||
      stage.stage < 1 ||
      stage.stage > CONFIG.totalStages
    ) {
      throw new Error(`Ungültige Stufennummer: ${stage.stage}`);
    }

    if (seenStages.has(stage.stage)) {
      throw new Error(`Doppelte Stufennummer: ${stage.stage}`);
    }
    seenStages.add(stage.stage);

    if (!SUPPORTED_TYPES.has(stage.type)) {
      throw new Error(`Nicht unterstützter Aufgabentyp in Stufe ${stage.stage}: ${stage.type}`);
    }

    if (typeof stage.question !== 'string' || !stage.question.trim()) {
      throw new Error(`Stufe ${stage.stage}: Frage fehlt.`);
    }

    if (!Array.isArray(stage.options) || stage.options.length < 2) {
      throw new Error(`Stufe ${stage.stage}: Mindestens zwei Antwortoptionen nötig.`);
    }

    if (stage.options.some((option) => typeof option !== 'string' || !option.trim())) {
      throw new Error(`Stufe ${stage.stage}: Ungültige Antwortoption.`);
    }

    if (
      !Number.isInteger(stage.correctIndex) ||
      stage.correctIndex < 0 ||
      stage.correctIndex >= stage.options.length
    ) {
      throw new Error(`Stufe ${stage.stage}: correctIndex ist ungültig.`);
    }

    if (typeof stage.reward !== 'string' || !stage.reward.trim()) {
      throw new Error(`Stufe ${stage.stage}: Belohnung fehlt.`);
    }

    if (typeof stage.fuseLabel !== 'string' || !stage.fuseLabel.trim()) {
      throw new Error(`Stufe ${stage.stage}: Lunten-Label fehlt.`);
    }
  }

  for (let stage = 1; stage <= CONFIG.totalStages; stage += 1) {
    if (!seenStages.has(stage)) {
      throw new Error(`Stufe ${stage} fehlt.`);
    }
  }
}
