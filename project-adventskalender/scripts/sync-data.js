const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.resolve(__dirname, '..');
const dbPath = path.join(projectRoot, 'data', 'db.json');
const targetPath = path.join(projectRoot, 'data', 'questions.fallback.json');

function fail(message) {
  console.error(`sync-data: ${message}`);
  process.exit(1);
}

let db;
try {
  db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
} catch (error) {
  fail(`data/db.json konnte nicht gelesen werden: ${error.message}`);
}

const questions = db.questions;
if (!Array.isArray(questions)) fail('data/db.json enthält kein "questions"-Array.');
if (questions.length !== 24) fail(`erwartet werden 24 Fragen, gefunden: ${questions.length}`);

const days = new Set(questions.map((question) => question.day));
if (days.size !== 24) fail('die Türchen-Nummern sind nicht eindeutig.');

for (const question of questions) {
  if (question.type === 'mc') {
    if (!Array.isArray(question.options)) {
      fail(`Türchen ${question.day} hat keine Antwortoptionen.`);
    }
    if (!Number.isInteger(question.correctIndex)
      || question.correctIndex < 0
      || question.correctIndex >= question.options.length) {
      fail(`Türchen ${question.day} hat einen ungültigen correctIndex.`);
    }
  } else if (question.type === 'text') {
    if (typeof question.answer !== 'string' || question.answer.trim() === '') {
      fail(`Türchen ${question.day} braucht eine Textantwort.`);
    }
  } else if (question.type !== 'collect' && question.type !== 'shooter') {
    fail(`Türchen ${question.day} hat einen unbekannten Typ "${question.type}".`);
  }
}

fs.writeFileSync(targetPath, `${JSON.stringify(questions, null, 2)}\n`, 'utf8');
console.log(`sync-data: questions.fallback.json geschrieben (${questions.length} Fragen).`);
