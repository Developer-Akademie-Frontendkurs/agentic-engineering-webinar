import { nextOpenDay } from './state.js';

const WIDE_DAYS = new Set([3, 8, 14, 20]);

const doorGrid = document.getElementById('door-grid');
const quizDialog = document.getElementById('quiz-dialog');
const quizKicker = document.getElementById('quiz-kicker');
const quizTitle = document.getElementById('quiz-title');
const quizOptions = document.getElementById('quiz-options');
const quizFeedback = document.getElementById('quiz-feedback');
const resetDialog = document.getElementById('reset-dialog');
const resetButton = document.getElementById('reset-button');
const resetConfirm = document.getElementById('reset-confirm');
const banner = document.getElementById('banner');
const statusChip = document.getElementById('sync-status');
const loading = document.getElementById('loading');
const errorPanel = document.getElementById('load-error');
const errorText = document.getElementById('load-error-text');

let questionsByDay = new Map();
let currentQuestion = null;
let currentDay = null;
let resolving = false;
let callbacks = { onSolved: () => {}, onReset: () => {} };

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function createElement(tag, className, text, ariaHidden) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  if (ariaHidden) element.setAttribute('aria-hidden', 'true');
  return element;
}

function doorLabel(day, solved, open, question) {
  if (solved) return `Türchen ${day}, gelöst: ${question?.reward ?? 'Geschafft!'}`;
  if (open) return `Türchen ${day}, jetzt spielbar`;
  return `Türchen ${day}, verriegelt`;
}

export function initUi(handlers = {}) {
  callbacks = { ...callbacks, ...handlers };

  doorGrid.addEventListener('click', handleDoorClick);
  quizOptions.addEventListener('click', handleAnswerClick);
  quizDialog.querySelector('[data-quiz-close]').addEventListener('click', () => quizDialog.close());
  resetButton.addEventListener('click', () => {
    if (!resetDialog.open) resetDialog.showModal();
  });
  resetDialog.querySelector('[data-reset-cancel]').addEventListener('click', () => resetDialog.close());
  resetConfirm.addEventListener('click', () => {
    resetDialog.close();
    callbacks.onReset();
  });
  banner.addEventListener('click', handleBannerClick);
}

export function renderCalendar(state, questions, justSolvedDay = null, animateEntrance = false) {
  questionsByDay = new Map(questions.map((question) => [question.day, question]));
  const solved = new Set(state.solvedDays);
  const openDay = nextOpenDay(state.solvedDays);
  const fragment = document.createDocumentFragment();

  for (const [index, day] of state.layout.entries()) {
    const question = questionsByDay.get(day);
    const isSolved = solved.has(day);
    const isOpen = !isSolved && day === openDay;

    const door = document.createElement('button');
    door.type = 'button';
    door.className = 'door';
    door.dataset.day = String(day);
    door.classList.add(isSolved ? 'door--solved' : isOpen ? 'door--open' : 'door--locked');
    if (day === 24) door.classList.add('door--finale');
    if (WIDE_DAYS.has(day)) door.classList.add('door--wide');
    if (day === justSolvedDay) door.classList.add('door--just-solved');
    if (!isSolved && !isOpen) door.setAttribute('aria-disabled', 'true');
    door.setAttribute('aria-label', doorLabel(day, isSolved, isOpen, question));
    if (animateEntrance) {
      door.classList.add('door--in');
      door.style.setProperty('--index', String(index));
    }

    door.append(
      createElement('span', 'door__number', String(day), true),
      createElement('span', 'door__face', isSolved ? '✅' : '🔒', true),
      createElement(
        'span',
        'door__reward',
        isSolved ? (question?.reward ?? 'Geschafft!') : '',
        true,
      ),
    );
    fragment.append(door);
  }

  doorGrid.replaceChildren(fragment);
  doorGrid.hidden = false;
  loading.hidden = true;
}

export function showBanner(day) {
  if (day === null) {
    banner.textContent = 'Alle Türchen gelöst 🎄';
    delete banner.dataset.target;
  } else {
    banner.textContent = `Türchen ${day} ist jetzt offen – hier geht's weiter!`;
    banner.dataset.target = String(day);
  }
  revealBanner();
}

function revealBanner() {
  banner.hidden = false;
  banner.classList.remove('banner--enter');
  banner.getBoundingClientRect();
  banner.classList.add('banner--enter');
}

export function showBannerMessage(text) {
  banner.textContent = text;
  delete banner.dataset.target;
  revealBanner();
}

export function hideBanner() {
  banner.hidden = true;
}

export function focusBanner() {
  if (!banner.hidden) banner.focus({ preventScroll: true });
}

export function focusDoor(day) {
  const door = doorGrid.querySelector(`.door[data-day="${day}"]`);
  if (!door) return;
  door.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'center',
  });
  door.focus({ preventScroll: true });
}

export function setStatus(text) {
  statusChip.textContent = text;
  statusChip.hidden = !text;
}

export function showLoadError(message) {
  loading.hidden = true;
  doorGrid.hidden = true;
  errorText.textContent = message;
  errorPanel.hidden = false;
}

export function hideLoadError() {
  errorPanel.hidden = true;
  loading.hidden = false;
}

export function celebrate(day) {
  if (prefersReducedMotion()) return;

  const door = doorGrid.querySelector(`.door[data-day="${day}"]`);
  const rect = door?.getBoundingClientRect();
  const originX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const originY = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
  const emojis = ['🎉', '⭐', '❄️', '🎁', '✨', '🌟'];

  for (let index = 0; index < 18; index += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.textContent = emojis[index % emojis.length];
    piece.style.left = `${originX + (Math.random() - 0.5) * 220}px`;
    piece.style.top = `${originY + (Math.random() - 0.5) * 40}px`;
    piece.style.setProperty('--dx', `${(Math.random() - 0.5) * 240}px`);
    piece.style.setProperty('--rot', `${(Math.random() - 0.5) * 540}deg`);
    piece.style.setProperty('--fall', `${240 + Math.random() * 140}px`);
    piece.style.setProperty('--size', `${(0.9 + Math.random() * 0.9).toFixed(2)}rem`);
    piece.style.setProperty('--duration', `${(0.8 + Math.random() * 0.6).toFixed(2)}s`);
    piece.addEventListener('animationend', () => piece.remove(), { once: true });
    document.body.append(piece);
  }
}

function handleDoorClick(event) {
  const door = event.target.closest('.door');
  if (!door) return;
  if (door.getAttribute('aria-disabled') === 'true') return;

  const day = Number(door.dataset.day);
  const question = questionsByDay.get(day);

  if (door.classList.contains('door--solved')) {
    showBannerMessage(`Türchen ${day}: ${question?.reward ?? 'Geschafft!'}`);
    return;
  }

  if (question) openQuiz(day, question);
}

function openQuiz(day, question) {
  currentDay = day;
  currentQuestion = question;
  resolving = false;
  quizKicker.textContent = `Türchen ${day}`;
  quizTitle.textContent = question.question;
  quizFeedback.textContent = '';
  quizOptions.replaceChildren(
    ...question.options.map((text, index) => {
      const option = document.createElement('button');
      option.type = 'button';
      option.className = 'quiz-option';
      option.dataset.index = String(index);
      option.textContent = text;
      option.style.setProperty('--index', String(index));
      return option;
    }),
  );
  if (!quizDialog.open) quizDialog.showModal();
  quizOptions.querySelector('.quiz-option')?.focus();
}

function handleAnswerClick(event) {
  const option = event.target.closest('.quiz-option');
  if (!option || !currentQuestion || resolving) return;

  const index = Number(option.dataset.index);
  if (index === currentQuestion.correctIndex) {
    resolving = true;
    option.classList.add('quiz-option--correct');
    for (const button of quizOptions.querySelectorAll('.quiz-option')) {
      button.disabled = true;
    }
    quizFeedback.textContent = 'Richtig! 🎉';
    const solvedDay = currentDay;
    window.setTimeout(() => {
      quizDialog.close();
      callbacks.onSolved(solvedDay);
    }, prefersReducedMotion() ? 50 : 450);
    return;
  }

  option.classList.add('quiz-option--wrong');
  option.disabled = true;
  quizFeedback.textContent = 'Das war leider nicht richtig. Versuch es noch einmal!';
}

function handleBannerClick() {
  const target = banner.dataset.target ? Number(banner.dataset.target) : null;
  hideBanner();
  if (target) focusDoor(target);
}
