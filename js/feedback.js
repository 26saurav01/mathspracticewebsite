const feedbackForm = document.getElementById("feedbackForm");
const studentName = document.getElementById("studentName");
const enrolmentInput = document.getElementById("enrolmentInput");
const emailInput = document.getElementById("emailInput");
const preferredLevel = document.getElementById("preferredLevel");
const commentsInput = document.getElementById("commentsInput");

const nameError = document.getElementById("nameError");
const enrolError = document.getElementById("enrolError");
const emailError = document.getElementById("emailError");
const levelError = document.getElementById("levelError");
const commentsError = document.getElementById("commentsError");
const formSuccessBanner = document.getElementById("formSuccessBanner");
const feedbackList = document.getElementById("feedbackList");

const submittedEntries = [];

feedbackForm.addEventListener("submit", (e) => {
  e.preventDefault();
  nameError.textContent = "";
  enrolError.textContent = "";
  emailError.textContent = "";
  levelError.textContent = "";
  commentsError.textContent = "";
  formSuccessBanner.style.display = "none";

  let isValid = true;

  if (studentName.value.trim().length < 2) {
    nameError.textContent = "Please enter your full name (at least 2 characters).";
    isValid = false;
  }

  if (!/^BTTC\d{7}$/i.test(enrolmentInput.value.trim())) {
    enrolError.textContent = "Enter a valid MITS enrolment number (format: BTTC2601121).";
    isValid = false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  if (preferredLevel.value === "") {
    levelError.textContent = "Please select your preferred difficulty level.";
    isValid = false;
  }

  if (commentsInput.value.trim().length < 10) {
    commentsError.textContent = "Feedback must be at least 10 characters long.";
    isValid = false;
  }

  if (!isValid) return;

  submittedEntries.unshift({
    name: studentName.value.trim(),
    enrol: enrolmentInput.value.trim().toUpperCase(),
    level: preferredLevel.value,
    comment: commentsInput.value.trim()
  });

  feedbackList.innerHTML = "";
  submittedEntries.forEach((entry) => {
    const li = document.createElement("li");
    li.textContent = `${entry.name} (${entry.enrol}) [${entry.level}]: ${entry.comment}`;
    feedbackList.appendChild(li);
  });

  formSuccessBanner.className = "feedback-banner success";
  formSuccessBanner.textContent = "Thank you! Your feedback has been validated and recorded.";
  feedbackForm.reset();
});
