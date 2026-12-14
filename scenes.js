import {
  tasks,
  delay,
  coach,
  price,
  day,
  times,
  free,
  chat,
  finale as f,
} from "./content.js";
import { pose } from "./art.js";
const blade = `<div class="edge">Левая нога · вид сзади · ход назад
<svg viewBox="0 0 300 205" aria-hidden="true">
<defs><linearGradient id="leather"><stop stop-color="#b2c9e6"/><stop offset=".45" stop-color="white"/><stop offset=".85" stop-color="#e0ecfc"/><stop offset="1" stop-color="#8ba9ca"/></linearGradient></defs>
<path d="M0 181H300V205H0" fill="#c6e2ff"/><path d="M0 181H300M28 193H98M192 187H280" stroke="#599bde"/>
<path d="M150 5V180" stroke="#709ecd" stroke-dasharray="4"/>
<g id="boot" stroke="#1b3866" stroke-width="2">
<path d="M130 5H170V76H130Z" fill="#132e59"/>
<path d="M115 35Q150 20 185 35C198 49 177 94 185 112Q193 140 150 140Q107 140 115 112C123 94 102 49 115 35Z" fill="url(#leather)"/>
<path d="M113 46Q150 31 187 46M117 103Q150 73 183 103M144 40V89M156 40V89" fill="none" stroke="#809fcb"/>
<path d="M114 126Q150 135 186 126L181 149Q150 154 119 149Z" fill="#925434"/>
<path d="M122 150H178L158 161V181Q150 173 142 181V161Z" fill="url(#leather)"/>
<path d="M144 164V179M156 164V179" stroke="#506991"/></g>
<circle id="dot" cy="181" r="4" fill="#fa392b"/></svg>
<label>Наклон <output>0°</output><input type="range" min="-24" max="24" value="0" aria-label="Наклон конька"></label><div class="ends"><span>Наружу</span><span>Внутрь</span></div></div>`;
function skate(scene) {
  const svg = scene.querySelector("svg"),
    slider = scene.querySelector("input");
  function update() {
    const stale = scene.querySelector(".error");
    if (stale) {
      stale.textContent = "";
      stale.className = "";
    }
    const v = +slider.value,
      x = 150 + Math.sign(v) * 8;
    svg
      .querySelector("#boot")
      .setAttribute("transform", `rotate(${v} ${x} 181)`);
    svg.querySelector("#dot").setAttribute("cx", x);
    scene.querySelector("output").value = v + "°";
  }
  function drag(e) {
    const rect = svg.getBoundingClientRect();
    slider.value =
      ((e.clientX - rect.left - rect.width / 2) * 115) / rect.width;
    update();
  }
  slider.oninput = update;
  update();
  svg.onpointerdown = (e) => {
    if (slider.disabled) return;
    svg.setPointerCapture(e.pointerId);
    drag(e);
  };
  svg.onpointermove = (e) => {
    if (!slider.disabled && svg.hasPointerCapture(e.pointerId)) drag(e);
  };
}
const button = (id, text, cls = "cta") =>
  `<button class="${cls}" data-id="${id}">${text}</button>`;
const title = (text) => `<h2 id="heading">${text}</h2>`;
const skip = button("skip", "Пропустить", "plain");
const check = `<span class="box"></span>${tasks[0].title}`;
const poseKeys = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const deepPoses = ["5", "6", "7", "8"];
export function start({ dialog, scene, show, photo }, direct) {
  let timer,
    stage = "CAPTCHA",
    index = 0,
    errors = 0;
  const selected = new Set();
  const lastUsed = new Map();
  const later = (fn, ms) => {
    clearTimeout(timer);
    timer = setTimeout(fn, ms);
  };
  function draw(label, body) {
    clearTimeout(timer);
    dialog.dataset.stage = stage;
    show(label, body);
  }
  dialog.addEventListener(
    "close",
    () => {
      clearTimeout(timer);
      scene.onclick = null;
      scene.innerHTML = "";
      delete dialog.dataset.stage;
    },
    { once: true },
  );
  function task(n) {
    index = n;
    errors = 0;
    selected.clear();
    lastUsed.clear();
    const t = tasks[n];
    let html = title(t.title);
    switch (t.type) {
      case "check":
        html = `<h2 id="heading"><button class="check" data-id="check" role="checkbox" aria-checked="false">${check}</button></h2>`;
        break;
      case "staff":
      case "knees": {
        const people = t.type === "staff";
        const keys = people ? t.answer : poseKeys;
        html +=
          '<div class="tiles">' +
          keys
            .map(
              (k) =>
                `<button data-id="tile" data-key="${k}" aria-pressed="false" ${people ? "" : `aria-label="Поза ${k + 1} из 9, ${["почти прямые ноги", "слегка согнуты", "среднее сгибание", "сильное сгибание", "присед", "глубокий присед", "почти пистолетик", "пистолетик", "сидя на льду"][k]}"`}>${people ? photo(k, "mini") : pose(k)}</button>`,
            )
            .join("") +
          "</div>";
        break;
      }
      case "last":
        html += t.options
          .map((o, i) => button("option", o, "option o" + i))
          .join("");
        break;
      case "edge":
        html += blade;
        break;
      case "done":
        stage = "FINALE";
        draw(
          "Запись",
          `<div class="tick">✓</div>${html}${button("schedule", "Расписание занятий")}`,
        );
        later(schedule, delay.done);
        return;
    }
    draw(
      "Проверка · " + (n + 1) + " / " + tasks.length,
      html +
        '<div role="status"></div>' +
        (t.answer instanceof Array
          ? button("verify", t.type === "knees" ? "Ни одного" : "Проверить")
          : "") +
        skip,
    );
    if (t.type === "edge") skate(scene);
  }
  function leastRecent(lines) {
    // Keep each pool rotating even when the set of eligible portraits changes.
    const previousUse = (line) => lastUsed.get(line) ?? -1;
    const line = lines.reduce((oldest, candidate) =>
      previousUse(candidate) < previousUse(oldest) ? candidate : oldest,
    );
    lastUsed.set(line, errors);
    return line;
  }
  function errorMessage(t) {
    if (t.type === "staff") {
      if (errors % 2) return leastRecent(t.generalErrors);
      const missing = Object.entries(t.portraitErrors)
        .filter(([id]) => !selected.has(id))
        .map(([, line]) => line);
      return leastRecent(missing);
    }
    if (t.type === "knees") {
      if (selected.size === poseKeys.length)
        return leastRecent(t.allPosesErrors);
      if (deepPoses.some((key) => selected.has(key)))
        return leastRecent(t.deepPoseErrors);
      const level = Math.floor(errors / 2) + Math.floor((selected.size - 1) / 3);
      return leastRecent(t.errorsByLevel[Math.min(level, t.errorsByLevel.length - 1)]);
    }
    return t.errors[Math.min(errors, t.errors.length - 1)];
  }
  function verify(option) {
    const t = tasks[index],
      a = t.answer;
    const correct =
      t.type === "edge"
        ? ((v) => v >= a[0] && v <= a[1])(+scene.querySelector("input").value)
        : t.type === "last"
          ? option === a
          : selected.size === a.length && a.every((k) => selected.has(k));
    const feedback = scene.querySelector("[role=status]");
    if (!correct) {
      feedback.textContent = errorMessage(t);
      errors += 1;
      feedback.className = "error";
      return;
    }
    if (!t.success) {
      task(index + 1);
      return;
    }
    feedback.className = "good";
    feedback.textContent = t.success;
    scene
      .querySelectorAll("button:not(.plain),input")
      .forEach((el) => (el.disabled = true));
    later(() => task(index + 1), delay.success);
  }
  function schedule() {
    stage = "FINALE";
    draw(
      "Расписание занятий",
      title(day) +
        times
          .map((t) =>
            t === free
              ? button("slot", t + " · свободно")
              : `<div class="fact">${t}<span>занято</span></div>`,
          )
          .join("") +
        button("begin", "Пройти проверку заново", "plain"),
    );
  }
  function again() {
    draw("Проверка", title(`<span class="check">${check}</span>`) + skip);
    later(go, delay.again);
  }
  function go() {
    draw("Запись", title(f.go) + skip);
    later(messages, delay.go);
  }
  function messages() {
    stage = "FINALE";
    draw(
      "Переписка",
      title(coach.name) +
        `<small>${f.status}</small><div class="messages" aria-live="polite"></div>`,
    );
    const status = scene.querySelector("small"),
      log = scene.querySelector(".messages");
    let i = 0;
    function line() {
      log.insertAdjacentHTML("beforeend", "<p>" + chat[i++][1] + "</p>");
    }
    function next() {
      if (i === chat.length) {
        status.textContent = f.status;
        later(end, delay.final);
        return;
      }
      status.textContent = "Печатает…";
      later(() => {
        line();
        next();
      }, chat[i][0]);
    }
    later(next, delay.check);
  }
  function end() {
    draw(
      "Запись",
      title(f.cancel) +
        "<p>" +
        f.reason +
        "</p>" +
        button("close", "Понятно, Юрий") +
        button("begin", "Пройти заново", "plain"),
    );
  }
  scene.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    const id = b.dataset.id;
    switch (id) {
      case "begin":
        stage = "CAPTCHA";
        task(0);
        break;
      case "check":
        b.disabled = true;
        b.setAttribute("aria-checked", "true");
        later(() => task(1), delay.check);
        break;
      case "tile": {
        const key = b.dataset.key;
        const stale = scene.querySelector(".error");
        if (stale) {
          stale.textContent = "";
          stale.className = "";
        }
        if (selected.has(key)) selected.delete(key);
        else selected.add(key);
        b.setAttribute("aria-pressed", selected.has(key));
        if (tasks[index].type === "knees")
          scene.querySelector("[data-id=verify]").textContent = selected.size
            ? "Проверить"
            : "Ни одного";
        break;
      }
      case "verify":
        verify();
        break;
      case "option":
        verify([...scene.querySelectorAll(".option")].indexOf(b));
        break;
      case "skip":
        if (stage === "CAPTCHA") task(index + 1);
        else messages();
        break;
      case "schedule":
        schedule();
        break;
      case "slot":
        draw(
          day + " · " + free,
          title(f.question) +
            button("yes", "Да") +
            button("no", "Нет", "plain"),
        );
        break;
      case "yes":
      case "no":
        draw("ОФП", title(f[id]) + skip);
        later(again, delay.reply);
        break;
      case "close":
        dialog.close();
        break;
    }
  };
  if (direct) messages();
  else
    draw(
      "Индивидуальное занятие",
      title(coach.name) +
        `<p>Каток «Монолёд» · ${day.toLowerCase()}<br>До последнего раза · ${price}</p>` +
        button("begin", "Начать проверку"),
    );
}
