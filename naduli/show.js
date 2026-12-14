const stage = document.querySelector(".stage");
const snout = document.querySelector(".snout");
const motion = document.querySelector(".motion");
const response = document.querySelector(".response");
const preference = matchMedia("(prefers-reduced-motion: reduce)");
const verdicts = [
  "Пятачок подтверждает.",
  "Пятачок настаивает.",
  "Свинка просит внести хрюк в протокол.",
  "Пятачок ушёл на заливку.",
];
let motionEnabled = !preference.matches;
let presses = 0;

function play() {
  stage.classList.remove("act");
  if (!motionEnabled) return;
  // Flush styles so another press restarts the current performance.
  void stage.offsetWidth;
  stage.classList.add("act");
}

function updateMotion() {
  motion.setAttribute("aria-pressed", String(motionEnabled));
  if (!motionEnabled) stage.classList.remove("act");
}

snout.addEventListener("click", () => {
  response.textContent = verdicts[presses % verdicts.length];
  presses += 1;
  play();
});

motion.addEventListener("click", () => {
  motionEnabled = !motionEnabled;
  stage.classList.toggle("motion-opt-in", motionEnabled);
  updateMotion();
  if (motionEnabled) play();
});

preference.addEventListener("change", () => {
  motionEnabled = !preference.matches;
  stage.classList.remove("motion-opt-in");
  updateMotion();
});

snout.hidden = false;
motion.hidden = false;
updateMotion();
play();
