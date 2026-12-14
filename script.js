const answers = ["flag{shift_is_4}", "WALL", "flag{raven_roost}", "BLUE", "3", "RIGHT"];
const solved = new Set();
const scoreDisplay = document.querySelector("#score-display");
const resultDialog = document.querySelector("#result-dialog");
const resultMessage = document.querySelector("#result-message");
const hintButton = document.querySelector("#hint-button");
const hint = document.querySelector("#hint");

hintButton.addEventListener("click", () => {
  const isExpanded = hintButton.getAttribute("aria-expanded") === "true";
  hintButton.setAttribute("aria-expanded", String(!isExpanded));
  hint.hidden = isExpanded;
});

document.querySelectorAll(".answer-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const challenge = Number(form.dataset.challenge);
    const input = form.elements.answer;
    const feedback = form.nextElementSibling;
    const isCorrect = input.value.trim().toLowerCase() === answers[challenge].toLowerCase();

    feedback.classList.toggle("success", isCorrect);
    feedback.classList.toggle("error", !isCorrect);
    feedback.textContent = isCorrect ? "Correct. Mark added." : "Not quite. Keep looking.";

    if (isCorrect) {
      solved.add(challenge);
      form.querySelector("button").disabled = true;
      input.disabled = true;
    }

    const score = solved.size * 100;
    scoreDisplay.innerHTML = `SCORE&nbsp; ${String(score).padStart(3, "0")}`;
    resultMessage.textContent = `Your score is ${String(score).padStart(3, "0")}.`;
    resultDialog.showModal();
  });
});

document.querySelector("#continue-button").addEventListener("click", () => {
  resultDialog.close();
});
