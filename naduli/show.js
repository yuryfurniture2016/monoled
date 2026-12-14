const pig = document.querySelector(".pig");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let burst;

pig.addEventListener("click", () => {
  if (reducedMotion.matches) return;
  burst?.cancel();
  burst = pig.animate([
    { transform: "none" },
    { transform: "translateY(10px) scale(1.2, .85) rotate(-9deg)", offset: .18 },
    { transform: "translateY(-25px) scale(1.24) rotate(11deg)", offset: .38 },
    { transform: "translate(-6px, 4px) scale(1.09) rotate(-8deg)", offset: .58 },
    { transform: "translate(6px, -7px) scale(1.14) rotate(6deg)", offset: .76 },
    { transform: "none" },
  ], { duration: 620, easing: "ease-out" });
});

reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) burst?.cancel();
});
