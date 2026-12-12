/* Quiz dialog: question, answer checking, reward. */
const Quiz = (() => {
  const dialog = document.getElementById("quiz-dialog");
  const stageLabel = document.getElementById("quiz-stage");
  const title = document.getElementById("quiz-title");
  const options = document.getElementById("quiz-options");
  const feedback = document.getElementById("quiz-feedback");
  const reward = document.getElementById("quiz-reward");
  const rewardText = document.getElementById("quiz-reward-text");
  const continueButton = document.getElementById("continue-button");

  let currentStage = null;

  function resetFeedback() {
    feedback.textContent = "";
    feedback.className = "quiz__feedback";
  }

  function open(stage) {
    currentStage = stage;

    stageLabel.textContent = stage.fuseLabel;
    title.textContent = stage.question;
    resetFeedback();
    reward.hidden = true;
    continueButton.textContent = "Weiter zur nächsten Stufe";
    options.innerHTML = "";

    stage.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option";
      button.textContent = option;
      button.addEventListener("click", () => checkAnswer(index));
      options.appendChild(button);
    });

    dialog.showModal();
    const firstOption = options.querySelector("button");
    if (firstOption) firstOption.focus();
  }

  function openSolved(stage) {
    currentStage = stage;

    stageLabel.textContent = stage.fuseLabel;
    title.textContent = "Diese Stufe ist bereits gezündet.";
    resetFeedback();
    options.innerHTML = "";
    rewardText.textContent = stage.reward;
    reward.hidden = false;
    continueButton.textContent = "Schließen";

    dialog.showModal();
    continueButton.focus();
  }

  function checkAnswer(index) {
    if (!currentStage) return;

    if (index === currentStage.correctIndex) {
      GameState.markSolved(currentStage.stage);
      Array.from(options.children).forEach((button) => {
        button.disabled = true;
      });
      options.children[index].classList.add("option--correct");
      feedback.textContent = "Richtig!";
      feedback.classList.add("quiz__feedback--success");
      rewardText.textContent = currentStage.reward;
      reward.hidden = false;
      continueButton.focus();
      return;
    }

    options.children[index].classList.add("option--wrong");
    options.children[index].disabled = true;
    feedback.textContent = "Blindgänger — versuch's noch mal!";
    feedback.classList.add("quiz__feedback--error");
  }

  function isOpen() {
    return dialog.open;
  }

  function close() {
    dialog.close();
  }

  return { open, openSolved, close, isOpen };
})();
