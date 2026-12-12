import { isCorrectTextAnswer } from './state.js';
import { createMiniGame, createRealScheduler, gameConfigFor } from './minigame.js';

const WIDE_DAYS = new Set([3, 8, 14, 20]);

const doorGrid = document.getElementById('door-grid');
const quizDialog = document.getElementById('quiz-dialog');
const quizKicker = document.getElementById('quiz-kicker');
const quizTitle = document.getElementById('quiz-title');
const quizOptions = document.getElementById('quiz-options');
const quizFeedback = document.getElementById('quiz-feedback');
const textForm = document.getElementById('text-form');
const textInput = document.getElementById('text-input');
const gamePanel = document.getElementById('game-panel');
const gameGoal = document.getElementById('game-goal');
const gameTime = document.getElementById('game-time');
const gameScore = document.getElementById('game-score');
const gameArea = document.getElementById('game-area');
const gameRetry = document.getElementById('game-retry');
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
let activeGame = null;
const gameTargets = new Map();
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
  const finale = day === 24 ? ', Finale' : '';
  if (solved) return `Türchen ${day}${finale}, gelöst: ${question?.reward ?? 'Geschafft!'}`;
  if (open) return `Türchen ${day}${finale}, jetzt spielbar`;
  return `Türchen ${day}${finale}, verriegelt`;
}

export function initUi(handlers = {}) {
  callbacks = { ...callbacks, ...handlers };

  doorGrid.addEventListener('click', handleDoorClick);
  quizOptions.addEventListener('click', handleAnswerClick);
  textForm.addEventListener('submit', handleTextSubmit);
  gameArea.addEventListener('click', handleGameClick);
  gameRetry.addEventListener('click', () => {
    if (currentQuestion) startGame(currentQuestion);
  });
  quizDialog.querySelector('[data-quiz-close]').addEventListener('click', () => quizDialog.close());
  quizDialog.addEventListener('close', stopGame);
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

export function renderCalendar(state, questions, openDays, options = {}) {
  const { justSolvedDay = null, animateEntrance = false } = options;
  questionsByDay = new Map(questions.map((question) => [question.day, question]));
  const solved = new Set(state.solvedDays);
  const open = new Set(openDays);
  const fragment = document.createDocumentFragment();

  for (const [index, day] of state.layout.entries()) {
    const question = questionsByDay.get(day);
    const isSolved = solved.has(day);
    const isOpen = !isSolved && open.has(day);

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
    if (day === 24) {
      door.append(createElement('span', 'door__star', '⭐', true));
    }
    fragment.append(door);
  }

  doorGrid.replaceChildren(fragment);
  doorGrid.hidden = false;
  loading.hidden = true;
}

export function showBanner(text, targetDay = null) {
  banner.textContent = text;
  if (targetDay === null) {
    delete banner.dataset.target;
  } else {
    banner.dataset.target = String(targetDay);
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
  showBanner(text);
}

export function hideBanner() {
  banner.hidden = true;
}

export function focusDoor(day, { scroll = true } = {}) {
  const door = doorGrid.querySelector(`.door[data-day="${day}"]`);
  if (!door) return;
  if (scroll) {
    door.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'center',
    });
  }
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
  stopGame();
  currentDay = day;
  currentQuestion = question;
  resolving = false;
  quizKicker.textContent = `Türchen ${day}`;
  quizTitle.textContent = question.question;
  quizFeedback.textContent = '';
  textInput.disabled = false;
  gameRetry.hidden = true;

  if (question.type === 'mc') {
    showPanel('options');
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
    return;
  }

  if (question.type === 'text') {
    showPanel('text');
    textInput.value = '';
    if (!quizDialog.open) quizDialog.showModal();
    textInput.focus();
    return;
  }

  showPanel('game');
  if (!quizDialog.open) quizDialog.showModal();
  startGame(question);
}

function showPanel(panel) {
  quizOptions.hidden = panel !== 'options';
  textForm.hidden = panel !== 'text';
  gamePanel.hidden = panel !== 'game';
}

function handleTextSubmit(event) {
  event.preventDefault();
  if (!currentQuestion || currentQuestion.type !== 'text' || resolving) return;

  if (isCorrectTextAnswer(textInput.value, currentQuestion.answer)) {
    resolving = true;
    textInput.disabled = true;
    quizFeedback.textContent = 'Richtig! 🎉';
    const solvedDay = currentDay;
    window.setTimeout(() => {
      quizDialog.close();
      callbacks.onSolved(solvedDay);
    }, prefersReducedMotion() ? 50 : 450);
    return;
  }

  quizFeedback.textContent = 'Das war leider nicht richtig. Versuch es noch einmal!';
  textInput.select?.();
  textInput.focus();
}

function handleAnswerClick(event) {
  const option = event.target.closest('.quiz-option');
  if (!option || !currentQuestion || currentQuestion.type !== 'mc' || resolving) return;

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

function startGame(question) {
  stopGame();
  const config = gameConfigFor(question.type);
  if (!config) return;

  resolving = false;
  quizFeedback.textContent = '';
  gameRetry.hidden = true;
  gameGoal.textContent = `mindestens ${config.minScore} Treffer`;
  gameScore.textContent = '0';
  gameTime.textContent = `${Math.round(config.durationMs / 1000)} s`;
  gameArea.replaceChildren();

  activeGame = createMiniGame({
    ...config,
    scheduler: createRealScheduler(),
    onSpawn(id) {
      const target = document.createElement('button');
      target.type = 'button';
      target.className = 'game-target';
      target.dataset.targetId = String(id);
      target.textContent = question.target ?? '⭐';
      target.setAttribute('aria-label', 'Ziel treffen');
      target.style.left = `${6 + Math.random() * 78}%`;
      target.style.top = `${8 + Math.random() * 66}%`;
      gameTargets.set(id, target);
      gameArea.append(target);
      target.focus({ preventScroll: true });
    },
    onRemove(id) {
      const target = gameTargets.get(id);
      if (target) target.remove();
      gameTargets.delete(id);
    },
    onStats({ score, remainingMs }) {
      gameScore.textContent = String(score);
      gameTime.textContent = `${Math.ceil(remainingMs / 1000)} s`;
    },
    onFinish({ score, success }) {
      activeGame = null;
      gameTargets.clear();
      gameArea.replaceChildren();
      gameRetry.hidden = true;
      if (success) {
        resolving = true;
        quizFeedback.textContent = 'Geschafft! 🎉';
        const solvedDay = currentDay;
        window.setTimeout(() => {
          quizDialog.close();
          callbacks.onSolved(solvedDay);
        }, prefersReducedMotion() ? 50 : 650);
        return;
      }
      quizFeedback.textContent = `Du hast ${score} Treffer geschafft – nötig sind ${config.minScore}. Versuch es noch einmal!`;
      gameRetry.hidden = false;
      gameRetry.focus();
    },
  });
}

function handleGameClick(event) {
  const target = event.target.closest('.game-target');
  if (!target || !activeGame) return;
  activeGame.hit(Number(target.dataset.targetId));
}

function stopGame() {
  activeGame?.stop();
  activeGame = null;
  gameTargets.clear();
  gameArea.replaceChildren();
  gameRetry.hidden = true;
}

function handleBannerClick() {
  const target = banner.dataset.target ? Number(banner.dataset.target) : null;
  hideBanner();
  if (target) focusDoor(target);
}
