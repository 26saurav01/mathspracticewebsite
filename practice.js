const DIFFICULTY_SETTINGS = {
  easy: { max: 20, points: 10, ops: ["+", "-"] },
  medium: { max: 60, points: 20, ops: ["+", "-", "*"] },
  hard: { max: 150, points: 30, ops: ["+", "-", "*", "/"] }
};

let currentQuestion = null;
let state = JSON.parse(localStorage.getItem("mathPulseState")) || {
  score: 0,
  correct: 0,
  attempted: 0,
  streak: 0,
  bestStreak: 0,
  history: []
};

const difficultySelect = document.getElementById("difficultySelect");
const operationFilter = document.getElementById("operationFilter");
const newQuestionBtn = document.getElementById("newQuestionBtn");
const resetSessionBtn = document.getElementById("resetSessionBtn");
const questionBox = document.getElementById("questionBox");
const answerForm = document.getElementById("answerForm");
const answerInput = document.getElementById("answerInput");
const validationError = document.getElementById("validationError");
const feedbackBanner = document.getElementById("feedbackBanner");

const scoreDisplay = document.getElementById("scoreDisplay");
const ratioDisplay = document.getElementById("ratioDisplay");
const accuracyDisplay = document.getElementById("accuracyDisplay");
const streakDisplay = document.getElementById("streakDisplay");

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function saveState() {
  localStorage.setItem("mathPulseState", JSON.stringify(state));
}

function renderScoreboard() {
  scoreDisplay.textContent = state.score;
  ratioDisplay.textContent = `${state.correct} / ${state.attempted}`;
  const accuracy = state.attempted > 0 ? Math.round((state.correct / state.attempted) * 100) : 0;
  accuracyDisplay.textContent = `${accuracy}%`;
  streakDisplay.textContent = state.streak;
}

function generateRandomQuestion() {
  const level = difficultySelect.value;
  const config = DIFFICULTY_SETTINGS[level];
  const selectedOp = operationFilter.value;

  let op;
  if (selectedOp !== "all" && config.ops.includes(selectedOp)) {
    op = selectedOp;
  } else {
    if (selectedOp !== "all" && !config.ops.includes(selectedOp)) {
      operationFilter.value = "all";
    }
    op = config.ops[randomInt(0, config.ops.length - 1)];
  }

  let num1 = randomInt(1, config.max);
  let num2 = randomInt(1, config.max);
  let answer = 0;
  let displayOp = op;

  if (op === "+") {
    answer = num1 + num2;
  } else if (op === "-") {
    if (num2 > num1) [num1, num2] = [num2, num1];
    answer = num1 - num2;
  } else if (op === "*") {
    num1 = randomInt(2, Math.min(25, config.max));
    num2 = randomInt(2, 15);
    answer = num1 * num2;
    displayOp = "×";
  } else if (op === "/") {
    num2 = randomInt(2, 12);
    answer = randomInt(2, 15);
    num1 = num2 * answer;
    displayOp = "÷";
  }

  currentQuestion = {
    text: `${num1} ${displayOp} ${num2}`,
    answer,
    points: config.points,
    level: level.toUpperCase()
  };

  questionBox.textContent = `${currentQuestion.text} = ?`;
  answerInput.value = "";
  validationError.textContent = "";
  answerInput.focus();
}

answerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  validationError.textContent = "";

  const raw = answerInput.value.trim();
  if (raw === "") {
    validationError.textContent = "Validation Error: Please enter an answer before submitting.";
    answerInput.focus();
    return;
  }

  if (!/^-?\d+$/.test(raw)) {
    validationError.textContent = "Validation Error: Only valid whole integers are accepted.";
    answerInput.focus();
    return;
  }

  const userVal = parseInt(raw, 10);
  const isCorrect = userVal === currentQuestion.answer;

  state.attempted += 1;
  if (isCorrect) {
    state.correct += 1;
    state.score += currentQuestion.points;
    state.streak += 1;
    if (state.streak > state.bestStreak) {
      state.bestStreak = state.streak;
    }
    feedbackBanner.className = "feedback-banner success";
    feedbackBanner.textContent = `Correct! ${currentQuestion.text} = ${currentQuestion.answer} (+${currentQuestion.points} pts)`;
  } else {
    state.streak = 0;
    feedbackBanner.className = "feedback-banner error";
    feedbackBanner.textContent = `Incorrect! You entered ${userVal}. Correct answer for ${currentQuestion.text} is ${currentQuestion.answer}.`;
  }

  state.history.unshift({
    level: currentQuestion.level,
    question: currentQuestion.text,
    userAnswer: userVal,
    correctAnswer: currentQuestion.answer,
    status: isCorrect ? "Correct" : "Incorrect"
  });

  if (state.history.length > 25) {
    state.history.pop();
  }

  saveState();
  renderScoreboard();
  generateRandomQuestion();
});

difficultySelect.addEventListener("change", generateRandomQuestion);
operationFilter.addEventListener("change", generateRandomQuestion);
newQuestionBtn.addEventListener("click", () => {
  feedbackBanner.style.display = "none";
  generateRandomQuestion();
});

resetSessionBtn.addEventListener("click", () => {
  state = { score: 0, correct: 0, attempted: 0, streak: 0, bestStreak: 0, history: [] };
  saveState();
  renderScoreboard();
  feedbackBanner.className = "feedback-banner success";
  feedbackBanner.textContent = "Session score and streak have been reset to zero.";
  generateRandomQuestion();
});

renderScoreboard();
generateRandomQuestion();
