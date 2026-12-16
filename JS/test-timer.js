// Manage the quiz countdown in a separate file from question behavior.
let remainingSeconds = 15 * 60;
let timerStarted = false;
let timerInterval = null;

const timerDisplay = document.querySelector(".tp-timer__time");
const timerTotal = document.querySelector(".tp-timer__total");

// Convert seconds to the MM:SS format shown in the timer card.
function updateTimerDisplay() {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

// Start counting only once, after the user answers or chooses another question.
function startTestTimer() {
  if (timerStarted) return;

  timerStarted = true;
  if (timerTotal) timerTotal.textContent = "រយៈពេលសរុប ១៥ នាទី";

  timerInterval = setInterval(() => {
    remainingSeconds -= 1;
    updateTimerDisplay();

    if (remainingSeconds <= 0) {
      stopTestTimer();

      // Finish through the quiz controller if it is available.
      if (typeof finishQuiz === "function") finishQuiz();
    }
  }, 1000);
}

// Stop the countdown at submission or timeout.
function stopTestTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

// Reset both the visible time and countdown state for replay.
function resetTestTimer() {
  stopTestTimer();
  timerStarted = false;
  remainingSeconds = 15 * 60;
  updateTimerDisplay();

  if (timerTotal) timerTotal.textContent = "រង់ចាំចាប់ផ្តើម · ១៥ នាទី";
}

// Expose timer functions for test-play.js.
window.TestTimer = {
  start: startTestTimer,
  stop: stopTestTimer,
  reset: resetTestTimer
};

updateTimerDisplay();
