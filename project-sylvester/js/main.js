/* Bootstraps the game and wires the global controls. */
const App = (() => {
  const loading = document.getElementById("loading");
  const error = document.getElementById("error");
  const batteryWrap = document.getElementById("battery-wrap");
  const resetButton = document.getElementById("reset-button");
  const retryButton = document.getElementById("retry-button");
  const closeQuizButton = document.getElementById("close-quiz");
  const continueButton = document.getElementById("continue-button");

  function showLoading() {
    loading.hidden = false;
    error.hidden = true;
    batteryWrap.hidden = true;
  }

  function showBattery() {
    loading.hidden = true;
    error.hidden = true;
    batteryWrap.hidden = false;
  }

  function showError() {
    loading.hidden = true;
    batteryWrap.hidden = true;
    error.hidden = false;
  }

  async function start() {
    showLoading();
    try {
      const stages = await Api.fetchStages();
      GameState.setStages(stages);
      GameState.loadProgress();
      showBattery();
      Render.renderAll();
    } catch (requestError) {
      showError();
    }
  }

  function resetProgress() {
    const confirmed = window.confirm(
      "Fortschritt wirklich zurücksetzen? Alle gezündeten Stufen werden wieder verriegelt."
    );
    if (!confirmed) return;

    GameState.reset();
    Render.renderAll();
  }

  function init() {
    resetButton.addEventListener("click", resetProgress);
    retryButton.addEventListener("click", start);
    closeQuizButton.addEventListener("click", Quiz.close);
    continueButton.addEventListener("click", Quiz.close);
    document
      .getElementById("quiz-dialog")
      .addEventListener("close", Render.renderAll);

    start();
  }

  return { init };
})();

App.init();
