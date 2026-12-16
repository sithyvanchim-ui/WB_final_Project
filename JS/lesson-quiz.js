// Find the short quiz and all answer buttons on the lesson page.
const quizSection = document.querySelector(".lp-quiz");
const quizOptions = Array.from(document.querySelectorAll(".lp-option"));

// The correct answer is option B (value 6).
const correctAnswer = "B";

// Create a feedback area below the answer buttons.
const feedback = document.createElement("p");
feedback.className = "lp-quiz__feedback";
feedback.setAttribute("role", "status");
feedback.setAttribute("aria-live", "polite");
quizSection.appendChild(feedback);

// Check one selected answer and update all option states.
function checkAnswer(selectedButton) {
  const selectedKey = selectedButton.querySelector(".lp-option__key")?.textContent.trim();

  // Keep the same answer marked and prevent changing after submission.
  quizOptions.forEach(button => {
    button.disabled = true;

    const key = button.querySelector(".lp-option__key")?.textContent.trim();
    if (key === correctAnswer) {
      button.classList.add("lp-option--correct");
    }
  });

  if (selectedKey === correctAnswer) {
    selectedButton.classList.add("lp-option--selected-correct");
    feedback.className = "lp-quiz__feedback lp-quiz__feedback--correct";
    feedback.textContent = "ត្រឹមត្រូវ! (x² − 9)/(x − 3) = x + 3 ដូចនេះ លីមីតស្មើ 6។";
  } else {
    selectedButton.classList.add("lp-option--wrong");
    feedback.className = "lp-quiz__feedback lp-quiz__feedback--wrong";
    feedback.textContent = `មិនត្រឹមត្រូវ។ ចម្លើយត្រឹមត្រូវគឺ B = 6។ ព្រោះ (x² − 9)/(x − 3) = x + 3 និង x → 3។`;
  }
}

// Add click feedback to each answer button.
quizOptions.forEach(button => {
  button.setAttribute("aria-describedby", "quiz-feedback");
  button.addEventListener("click", () => checkAnswer(button));
});

feedback.id = "quiz-feedback";
