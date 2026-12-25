const openNote = document.querySelector("#open-note");
const note = document.querySelector("#note");
const dateButtons = document.querySelectorAll(".date-button");
const dateAnswer = document.querySelector("#date-answer");
const dateInvite = document.querySelector(".date-invite");
const cat = document.querySelector(".cat");
const catBubble = document.querySelector(".cat-bubble");

openNote.addEventListener("click", () => {
  note.scrollIntoView({ behavior: "smooth", block: "start" });
  openNote.textContent = "Your note is waiting below ♡";
  openNote.disabled = true;
  openNote.style.opacity = "0.8";
});

dateButtons.forEach((button) => {
  button.addEventListener("click", () => {
    dateButtons.forEach((option) => option.classList.remove("chosen"));
    button.classList.add("chosen");
    dateAnswer.textContent =
      button.dataset.answer === "heck-yeah"
        ? "That is the best answer. I’ll start planning something lovely ✦"
        : "Yay. I’m already looking forward to it ♡";
    celebrateDate(button.dataset.answer);
  });
});

function celebrateDate(answer) {
  dateInvite.classList.remove("celebrate");
  dateInvite.classList.remove("yes-mode", "heck-mode");
  cat.classList.remove("cat-celebrate");
  document.querySelectorAll(".celebration-particle").forEach((particle) => particle.remove());
  const isBigYes = answer === "heck-yeah";
  dateInvite.classList.add(isBigYes ? "heck-mode" : "yes-mode");
  catBubble.textContent = isBigYes ? "LET'S GO! ✦" : "yay! ♡";
  requestAnimationFrame(() => {
    dateInvite.classList.add("celebrate");
    cat.classList.add("cat-celebrate");
  });

  const symbols = isBigYes ? ["✦", "✧", "★", "◆"] : ["♡", "♥", "❣", "✧"];
  const colors = isBigYes
    ? ["#efad56", "#8f6b9c", "#c96e7e", "#4c2940"]
    : ["#c96e7e", "#e891a0", "#f29bab", "#efad56"];

  for (let index = 0; index < (isBigYes ? 42 : 28); index += 1) {
    const particle = document.createElement("span");
    particle.className = "celebration-particle";
    particle.textContent = symbols[index % symbols.length];
    particle.style.setProperty("--x", `${Math.random() * 100}%`);
    particle.style.setProperty("--drift", `${(Math.random() - 0.5) * 180}px`);
    particle.style.setProperty("--fall", `${isBigYes ? 170 : 130 + Math.random() * 170}px`);
    particle.style.setProperty("--delay", `${Math.random() * (isBigYes ? 0.45 : 0.25)}s`);
    particle.style.setProperty("--color", colors[index % colors.length]);
    particle.style.setProperty("--spin", `${Math.random() * 360 - 180}deg`);
    dateInvite.appendChild(particle);
    window.setTimeout(() => particle.remove(), 2300);
  }
}
