const savedScore = document.getElementById("savedScore");
const savedSolved = document.getElementById("savedSolved");
const savedAccuracy = document.getElementById("savedAccuracy");
const savedBestStreak = document.getElementById("savedBestStreak");
const historyTableBody = document.getElementById("historyTableBody");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

function renderProgress() {
  const state = JSON.parse(localStorage.getItem("mathPulseState")) || {
    score: 0,
    correct: 0,
    attempted: 0,
    bestStreak: 0,
    history: []
  };

  savedScore.textContent = state.score;
  savedSolved.textContent = `${state.correct} / ${state.attempted}`;
  const pct = state.attempted > 0 ? Math.round((state.correct / state.attempted) * 100) : 0;
  savedAccuracy.textContent = `${pct}%`;
  savedBestStreak.textContent = state.bestStreak;

  historyTableBody.innerHTML = "";
  if (!state.history || state.history.length === 0) {
    historyTableBody.innerHTML =
      '<tr><td colspan="6">No attempts recorded yet. Visit the Practice Arena to begin!</td></tr>';
    return;
  }

  state.history.forEach((item, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${item.level}</td>
      <td>${item.question}</td>
      <td>${item.userAnswer}</td>
      <td>${item.correctAnswer}</td>
      <td style="font-weight:700; color:${item.status === "Correct" ? "#15803d" : "#b91c1c"};">${item.status}</td>
    `;
    historyTableBody.appendChild(row);
  });
}

clearHistoryBtn.addEventListener("click", () => {
  localStorage.removeItem("mathPulseState");
  renderProgress();
});

renderProgress();
