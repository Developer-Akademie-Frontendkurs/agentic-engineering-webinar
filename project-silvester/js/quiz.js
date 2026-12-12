export function createQuiz({
  dialog,
  totalStages,
  elements,
  onSolved,
  onClose,
}) {
  const {
    eyebrow,
    title,
    question,
    options,
    feedback,
    continueButton,
    closeButton,
  } = elements;

  let currentStage = null;
  let attempts = 0;
  let solved = false;

  closeButton.addEventListener('click', () => dialog.close());
  continueButton.addEventListener('click', () => dialog.close());

  dialog.addEventListener('close', () => {
    const finishedStage = currentStage;
    const wasSolved = solved;
    reset();

    if (finishedStage) {
      onClose?.(finishedStage, wasSolved);
    }
  });

  function open(stage) {
    if (dialog.open) {
      return;
    }

    currentStage = stage;
    attempts = 0;
    solved = false;

    feedback.textContent = '';
    feedback.className = 'dialog__feedback';
    continueButton.hidden = true;
    continueButton.textContent =
      stage.stage === totalStages
        ? 'Weiter zum Finale'
        : 'Weiter zur nächsten Lunte';
    eyebrow.textContent = `Stufe ${stage.stage} von ${totalStages}`;
    title.textContent = stage.fuseLabel;
    question.textContent = stage.question;

    renderOptions(stage);
    dialog.showModal();

    requestAnimationFrame(() => {
      getFirstAvailableOption()?.focus();
    });
  }

  function renderOptions(stage) {
    options.replaceChildren();

    stage.options.forEach((optionText, index) => {
      const option = document.createElement('button');
      option.type = 'button';
      option.className = 'option';
      option.dataset.index = String(index);

      const letter = document.createElement('span');
      letter.className = 'option__letter';
      letter.setAttribute('aria-hidden', 'true');
      letter.textContent = String.fromCharCode(65 + index);

      const text = document.createElement('span');
      text.className = 'option__text';
      text.textContent = optionText;

      option.append(letter, text);
      option.addEventListener('click', () => handleAnswer(index, option));
      options.append(option);
    });
  }

  function handleAnswer(index, option) {
    if (solved || !currentStage) {
      return;
    }

    if (index === currentStage.correctIndex) {
      solved = true;
      option.classList.add('option--correct');
      options.querySelectorAll('button').forEach((button) => {
        button.disabled = true;
      });
      feedback.textContent = currentStage.reward;
      feedback.className = 'dialog__feedback is-success';
      continueButton.hidden = false;
      onSolved?.(currentStage);
      requestAnimationFrame(() => continueButton.focus());
      return;
    }

    attempts += 1;
    option.classList.add('option--wrong');
    option.disabled = true;
    feedback.className = 'dialog__feedback is-error';

    let preferredFocus = null;

    if (attempts === 1) {
      feedback.textContent =
        'Blindgänger! Die Lunte zischt, aber sie brennt noch nicht. Versuch es noch einmal.';
    } else if (attempts === 2) {
      const hintApplied = applyHint(option);
      feedback.textContent = hintApplied
        ? 'Blindgänger! Tipp: Eine falsche Antwort ist ausgeblendet. Versuch es noch einmal.'
        : 'Blindgänger! Schau dir die Antworten noch einmal genau an — eine ist sicher falsch.';
    } else {
      preferredFocus = revealCorrect();
      feedback.textContent = `Blindgänger! Die richtige Antwort ist „${currentStage.options[currentStage.correctIndex]}“. Klick sie an, um die Lunte zu zünden.`;
    }

    focusAfterWrong(preferredFocus);
  }

  function applyHint(clickedOption) {
    const wrongCandidates = [...options.querySelectorAll('button')].filter((button) => {
      const index = Number(button.dataset.index);
      return (
        index !== currentStage.correctIndex &&
        button !== clickedOption &&
        !button.hidden &&
        !button.disabled
      );
    });

    // Keep at least one wrong option for the third attempt so the
    // "reveal the correct answer" hint remains reachable.
    if (wrongCandidates.length < 2) {
      return false;
    }

    const candidate = wrongCandidates[0];
    candidate.hidden = true;
    candidate.disabled = true;
    return true;
  }

  function revealCorrect() {
    const correctOption = getOptionByIndex(currentStage.correctIndex);

    if (!correctOption) {
      return null;
    }

    correctOption.classList.add('option--correct', 'option--hinted');

    if (!correctOption.querySelector('.option__sr')) {
      const srLabel = document.createElement('span');
      srLabel.className = 'sr-only option__sr';
      srLabel.textContent = ' Richtige Antwort.';
      correctOption.append(srLabel);
    }

    return correctOption;
  }

  function focusAfterWrong(preferredFocus) {
    if (
      preferredFocus &&
      !preferredFocus.disabled &&
      !preferredFocus.hidden
    ) {
      preferredFocus.focus();
      return;
    }

    getFirstAvailableOption()?.focus();
  }

  function getFirstAvailableOption() {
    return options.querySelector('button:not([disabled]):not([hidden])');
  }

  function getOptionByIndex(index) {
    return options.querySelector(`button[data-index="${index}"]`);
  }

  function reset() {
    currentStage = null;
    attempts = 0;
    solved = false;
    options.replaceChildren();
    feedback.textContent = '';
    feedback.className = 'dialog__feedback';
    continueButton.hidden = true;
    eyebrow.textContent = '';
    title.textContent = '';
    question.textContent = '';
  }

  return { open };
}
