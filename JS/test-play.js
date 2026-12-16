const quiz = [
  {
    title: "សម្រួល និងគណនាលីមីត",
    question: "រកតម្លៃ lim (e⁴ˣ − 1)/(eˣ − 1) នៅពេល x → 0",
    formula: "<p class=\"tp-formula__lim\">lim<span>x → 0</span></p><p class=\"tp-formula__frac\"><span>e⁴ˣ − 1</span><span>eˣ − 1</span></p>",
    options: ["1", "2", "4", "8"],
    answer: 2
  },
  {
    title: "លីមីតដោយការរួមបញ្ចប់",
    question: "រកតម្លៃ lim (2 − √(x + 2))/(x³ − 8) នៅពេល x → 2",
    formula: "<p class=\"tp-formula__lim\">lim<span>x → 2</span></p><p class=\"tp-formula__frac\"><span>2 − √(x + 2)</span><span>x³ − 8</span></p>",
    options: ["1/48", "−1/48", "1/12", "−1/12"],
    answer: 1
  },
  {
    title: "បន្តភាពដោយទម្រង់លីមីត",
    question: "គណនាលីមីត lim (∛x − 1)/(√x − 1) នៅពេល x → 1",
    formula: "<p class=\"tp-formula__lim\">lim<span>x → 1</span></p><p class=\"tp-formula__frac\"><span>∛x − 1</span><span>√x − 1</span></p>",
    options: ["2/3", "3/2", "1", "0"],
    answer: 1
  },
  {
    title: "រកតម្លៃ a",
    question: "ស្វែងរក a ដែល lim [(1 + ax − √(1 + x))/x] = 1/8",
    formula: "<p class=\"tp-formula__lim\">lim<span>x → 0</span></p><p class=\"tp-formula__frac\"><span>1 + ax − √(1 + x)</span><span>x</span></p>",
    options: ["1/2", "3/4", "5/8", "1"],
    answer: 2
  },
  {
    title: "បន្តភាពនៅចំណុច 1",
    question: "រក a ដើម្បី f(x) = −2x + a នៅពេល x ≤ 1 និង f(x) = log₃x នៅពេល x > 1 បន្ត",
    formula: "<p class=\"tp-formula__frac\"><span>−2x + a, x ≤ 1</span><span>log₃x, x > 1</span></p>",
    options: ["a = 0", "a = 1", "a = 2", "a = 3"],
    answer: 2
  },
  {
    title: "បន្តភាពនៅចំណុច 0",
    question: "សួរពិនិត្យ៖ តើ a ត្រូវស្មើតម្លៃដូចម្តេច ដើម្បីអនុគមន៍ខាងក្រោមបន្តនៅ x = 0?",
    formula: "<div class=\"tp-piecewise\"><p><strong>a</strong><span>ប្រសិនបើ x ≤ 0</span></p><p><strong>x sin(1/x)</strong><span>ប្រសិនបើ x > 0</span></p></div>",
    hint: "គំនិត៖ តម្លៃនៅខាងឆ្វេង និងកំណត់តម្លៃនៅខាងស្តាំត្រូវស្មើគ្នា នៅពេល x = 0។",
    options: ["a = −1", "a = 0", "a = 1", "a = 2"],
    answer: 1
  },
  {
    title: "ប្រើទ្រឹស្តីតម្លៃកណ្តាល",
    question: "តើសមីការ sin x = x − 1 មានឫសក្នុងចន្លោះ (0, π) ឬទេ?",
    formula: "<p class=\"tp-formula__lim\">sin x = x − 1</p><p class=\"tp-formula__lim\"><span>(0, π)</span></p>",
    options: ["មានមួយឫសយ៉ាងតិច", "គ្មានឫស", "មានគ្រប់ចំនួន", "មិនអាចកំណត់បាន"],
    answer: 0
  },
  {
    title: "បន្តភាពលើចន្លោះ",
    question: "តើ f(x) = (|x| + 2x²)/x បន្តខាងឆ្វេង និងខាងស្ដាំនៅ x = 0 ដែរឬទេ?",
    formula: "<p class=\"tp-formula__frac\"><span>|x| + 2x²</span><span>x</span></p>",
    options: ["បន្តពីសងខាង", "បន្តតែខាងឆ្វេង", "បន្តតែកខាងស្តាំ", "មិនបន្តពីសងខាង"],
    answer: 3
  }
];

const keys = ["A", "B", "C", "D"];
const answers = new Array(quiz.length).fill(null);
let current = 0;
let remaining = 15 * 60;
let submitted = false;

const progress = document.getElementById("test-progress");
const title = document.querySelector(".tp-card__title");
const question = document.getElementById("test-question");
const formula = document.getElementById("test-formula");
const options = document.getElementById("test-options");
const back = document.getElementById("test-back");
const next = document.getElementById("test-next");
const timer = document.querySelector(".tp-timer__time");
const result = document.getElementById("test-result");
const questionList = document.getElementById("test-question-list");
const progressBar = document.getElementById("test-progress-bar");

function renderQuestion() {
  const item = quiz[current];
  progress.textContent = `សំណួរទី ${current + 1} នៃ ${quiz.length}`;
  progressBar.style.width = `${((current + 1) / quiz.length) * 100}%`;
  title.textContent = item.title;
  question.textContent = item.question;
  formula.innerHTML = item.formula;
  document.querySelectorAll(".tp-hint").forEach(hint => hint.remove());
  if (item.hint) {
    formula.insertAdjacentHTML("afterend", `<p class="tp-hint"><span>គំនិត</span>${item.hint}</p>`);
  }
  result.hidden = true;

  options.innerHTML = "";
  item.options.forEach((text, index) => {
    const label = document.createElement("label");
    label.className = "tp-option";
    label.innerHTML = `
      <input class="tp-option__input" type="radio" name="answer" value="${index}" ${answers[current] === index ? "checked" : ""}>
      <span class="tp-option__key">${keys[index]}</span>
      <span class="tp-option__text">${text}</span>
      <span class="tp-option__dot" aria-hidden="true"></span>
    `;
    options.appendChild(label);
  });

  back.disabled = current === 0;
  next.textContent = current === quiz.length - 1 ? "បញ្ចប់តេស្ត" : "បន្ទាប់";
  renderQuestionList();
}

function renderQuestionList() {
  questionList.innerHTML = "";
  quiz.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tp-question-button";
    button.textContent = String(index + 1).padStart(2, "0");
    button.setAttribute("aria-label", `ទៅសំណួរទី ${index + 1}`);

    if (index === current) {
      button.classList.add("tp-question-button--current");
      button.setAttribute("aria-current", "step");
    }
    if (answers[index] !== null) {
      button.classList.add("tp-question-button--answered");
    }

    button.addEventListener("click", () => {
      if (!submitted) {
        current = index;
        renderQuestion();
      }
    });
    questionList.appendChild(button);
  });
}

options.addEventListener("change", event => {
  if (event.target.matches(".tp-option__input")) {
    answers[current] = Number(event.target.value);
    renderQuestionList();
  }
});

back.addEventListener("click", () => {
  if (current > 0) {
    current -= 1;
    renderQuestion();
  }
});

next.addEventListener("click", () => {
  if (submitted) {
    window.location.reload();
    return;
  }

  if (answers[current] === null) {
    result.hidden = false;
    result.className = "tp-result tp-result--warning";
    result.textContent = "សូមជ្រើសរើសចម្លើយមុនពេលទៅសំណួរបន្ទាប់។";
    return;
  }

  if (current < quiz.length - 1) {
    current += 1;
    renderQuestion();
  } else {
    finishQuiz();
  }
});

function finishQuiz() {
  submitted = true;
  const score = answers.reduce((total, answer, index) => total + (answer === quiz[index].answer ? 1 : 0), 0);
  const percentage = Math.round((score / quiz.length) * 100);

  progress.textContent = "បញ្ចប់តេស្ត";
  progressBar.style.width = "100%";
  title.textContent = "លទ្ធផល";
  question.textContent = `អ្នកទទួលបាន ${score} ពិន្ទុពី ${quiz.length} សំណួរ`;
  formula.innerHTML = `<p class="tp-result__score">${percentage}%</p>`;
  options.innerHTML = "";
  result.hidden = false;
  result.className = "tp-result tp-result--complete";
  result.textContent = percentage >= 70
    ? "ល្អណាស់! អ្នកបានយល់ច្បាស់ពីមុខវិជ្ជាគណិតវិទ្យា។"
    : "ត្រូវព្យាយាមបន្ថែម។ អ្នកអាចត្រឡប់ទៅពិនិត្យមេរៀនម្តងទៀត។";
  back.disabled = true;
  next.textContent = "ធ្វើម្តងទៀត";
  questionList.querySelectorAll("button").forEach(button => {
    button.disabled = true;
  });
}

const timerInterval = setInterval(() => {
  remaining -= 1;
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  timer.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  if (remaining <= 0) {
    clearInterval(timerInterval);
    finishQuiz();
  }
}, 1000);

renderQuestion();
