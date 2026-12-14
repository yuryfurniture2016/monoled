import {
  staff,
  coach,
  fullName,
  price,
  images,
  extras,
  levels,
  replies,
  sideReply,
  videoReply,
  day,
} from "./content.js";
import { observe } from "./reactions.js";
import { pose } from "./art.js";
const root = document.body.dataset.root,
  profile = root === "../",
  url = root + "instructor/";
const $ = (s) => document.querySelector(s);
const svg = (d) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="${d}"/></svg>`;
const arrow = svg("M3 12H21M13 4L21 12L13 20");
const star = `<svg viewBox="0 0 60 60" aria-hidden="true">${Array.from({ length: 6 }, (_, i) => `<path transform="rotate(${i * 60} 30 30)" d="M30 30V1M20 8L30 17L40 8" stroke="currentColor" stroke-width="4" fill="none"/>`).join("")}</svg>`;
function photo(key, mode = "lazy") {
  const { path, alt, desktop, mobile, ratio, scale, fallback, small } =
    images[key];
  return `<span class="photo ${key}" style="--d:${desktop};--m:${mobile};--r:${ratio};--z:${scale}"><img alt="${alt}" src="${root}${mode === "mini" ? small : path}" ${key === "ice" && small ? `srcset="${root}${small} 860w, ${root}${path} 1536w" sizes="(max-width:760px) 100vw, 72vw"` : ""} data-fallback="${root + fallback}" ${mode === "lazy" ? 'loading="lazy"' : 'loading="eager"'}></span>`;
}
document.addEventListener(
  "error",
  ({ target: t }) => {
    if (t.dataset?.fallback) {
      t.removeAttribute("srcset");
      t.src = t.dataset.fallback;
      delete t.dataset.fallback;
    }
  },
  true,
);
const brand = `<a class="brand" href="${root}">${star}Монолёд</a>`;
const action = profile
  ? `<button class="cta" data-book>Записаться на занятие ${arrow}</button>`
  : `<a class="cta" href="${url}">Подобрать занятие ${arrow}</a>`;
const row = (q, a, attr = "") =>
  `<details ${attr}><summary>${q}</summary><div>${a}</div></details>`;
const schedule = `<section class="band" id="schedule"><div class="wrap split"><h2>Расписание занятий</h2><div><h3>${day} · индивидуально</h3><p>Выберите время для индивидуальной тренировки. Если вы впервые на льду, начнём с основ.</p>${action}</div></div></section>`;
const directions = `<section class="wrap split" id="map"><h2>Как добраться</h2><div><h3>Москва, 5-я Четверная ул. им. А. Трусовой, вл. 5</h3><p>На схеме отмечены вход, раздевалка и прокат коньков.</p><a class="link" href="https://timchik.click/naduli/" rel="noreferrer">Схема прохода ↗</a></div></section>`;
const faq = `<section class="wrap split" id="faq"><h2>Вопросы и ответы</h2><div>
${row("Где уточнить время работы катка?", `По субботам каток работает до ухода последнего посетителя. <a href="https://timchik.click/naduli/" rel="noreferrer">Уточнить время закрытия ↗</a>`)}
${row("Что взять на тренировку?", "Перчатки, термоноски и одежду, в которой удобно приседать.")}
${profile && extras.replace ? row("Можно ли поменять тренера?", `Да. Для этого обратитесь к <a href="#coach">старшему тренеру</a>.`) : ""}
</div></section>`;
const home = () => `
<div class="hero">${photo("ice", "hero")}
<div class="wrap intro">
<div class="season">${star} Зимний сезон 2026/27</div>
<h1><span>Каток</span> Монолёд</h1>
<p>${svg("M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0a3 3 0 1 1 6 0")}</svg>Москва</p>
<div class="actions">${action}<a class="link" href="#schedule">${svg("M3 5H21V21H3ZM3 10H21M8 2V8M16 2V8")}Расписание занятий</a></div></div>
<svg class="trace" viewBox="0 0 800 180" aria-hidden="true"><path d="M2 175C96 27 806 -17 740 54S180 176 199 109Q216 62 440 32" stroke="white" stroke-width="3" fill="none"/><path fill="white" d="M655 40l6 28 24 5-24 6-6 28-6-28-25-6 25-5Z"/></svg></div>
<section class="wrap split" id="about"><div><h2>Открытый каток</h2><p>Приходите кататься в своём темпе. Коньки можно взять напрокат, а первые шаги или сложный элемент разобрать на занятии с тренером.</p></div>${photo("detail")}</section>
<section class="wrap split" id="services"><h2>Услуги катка</h2><div>
${row("Прокат коньков", "В тёплом павильоне можно переобуться и оставить верхнюю одежду в гардеробе.")}
${row("Заточка", "За заточкой лезвий обратитесь к мастеру в павильоне проката.")}
${row("Помощник фигуриста", "Для первых шагов на льду можно взять напрокат устойчивую опору.")}</div></section>
<section class="band"><div class="wrap split"><h2>Занятия<br>с инструктором</h2><div><h3>Фигурное катание</h3><p>Впервые на коньках или хотите увереннее заходить на прыжок? Тренер подберёт упражнения под ваш уровень.</p><a class="cta" href="${url}">Посмотреть программу ${arrow}</a></div></div></section>
<section class="wrap" id="team"><h2>Команда катка</h2><div class="team">${staff.map((s, i) => `<button data-person="${i}">${photo(s.id)}<strong>${s.name}</strong><span>${s.role}</span>${arrow}</button>`).join("")}</div></section>
<section class="wrap notice"><div class="label">Объявление администрации</div><h2>Кадровые изменения</h2>
<p>В связи с отъездом старшего тренера Юрия Гном Гномыча Семеруненко на сборы временно приостанавливается работа проката, мастерской по заточке коньков и административного отдела.</p>
<p>Ледозаливочная машина также уехала на сборы.</p>
<div class="signature">Юр. лёд — ООО «Монолёд»<br>Фактическое лицо — ${fullName}</div></section>
${schedule + directions + faq}`;
const [firstPriceGroup, secondPriceGroup, currency] = price.split(" ");
const instructor = () => `
<section class="wrap split lead" id="coach"><div><a class="link" href="${root}">← Каток «Монолёд»</a><div class="label">Занятия с инструктором</div>
<h1>${coach.name}</h1><p>Индивидуальные занятия по фигурному катанию для взрослых. От первого скольжения до уверенного проката программы.</p>${action}</div>
<button class="portrait" aria-label="Портрет тренера">${photo("coach", "hero")}<span role="status"></span></button></section>
<section class="wrap split" id="bio"><div><h2>${fullName}</h2><p>${coach.bio}</p></div><div>
${[
  ["Специализация", "Одиночное катание"],
  ["Сильная сторона", "Левая"],
  ["Вторая сторона", "В процессе"],
  ["Место проведения", "Каток «Монолёд»"],
  ["Продолжительность", "До последнего раза"],
]
  .map(([k, v]) => `<div class="fact"><span>${k}</span><b>${v}</b></div>`)
  .join("")}
<div id="price"><p>Стоимость индивидуального занятия</p>
<figure class="price-quote">
  <blockquote><p>«Сейчас всё равно, Кунг-Фу Панда ли ты в программе, д’Артаньян или Владимир Ильич — такую программу тоже можно поставить. Здесь есть нравится — не нравится. Отталкиваясь от этого фундамента, система 5.9, 6.0 была понятнее.»</p></blockquote>
  <figcaption>— Алексей Ягудин</figcaption>
</figure>
<p class="price-lead">Когда критерий один — нравится или не нравится — стоимость рассчитывается по старой шкале.</p>
<div class="price-board">
<h3 class="price-amount" aria-label="${price}"><span>${firstPriceGroup}</span> <span>${secondPriceGroup} <span class="price-currency">${currency}</span></span></h3>
<h4>Обоснование цены</h4>
<div class="marks"><div><b>6,0</b>Техника</div><div><b>6,0</b>Артистизм</div></div>
</div></div></div></section>
<div class="band quote"><blockquote class="wrap">«Я же вижу, когда ты просто по кругу катаешься».</blockquote></div>
<section class="wrap split"><h2>Методика</h2><div><h3>Программа занятия</h3><p>Разминка вне льда, скольжение на рёбрах, вращения и прыжки по уровню подготовки. В конце разбираем видеозапись.</p>
${extras.level ? row("Уровень подготовки", `<select aria-label="Уровень подготовки"><option disabled selected>Выберите уровень</option>${levels.map((l) => `<option>${l}</option>`).join("")}</select><output></output>`) : ""}
${extras.side ? row("В какую сторону вам удобнее вращаться?", `<div class="side"><button>По часовой стрелке</button><button>Против часовой стрелки</button></div><output></output>`) : ""}
${extras.video ? row("Колени на видео", `<div class="video">${pose(5)}<button>Как мне кажется</button><button>Как на видео</button></div><output></output>`) : ""}
</div></section>${schedule}
<section class="wrap split"><h2>Разбор техники</h2><div><h3>Как выглядит ваш прокат со стороны?</h3><p>Тренер смотрит, что происходит до прыжка, в воздухе и на выезде. Посмотрите, на что он обратит внимание при разборе.</p><button class="cta" data-chat>Посмотреть разбор ${arrow}</button></div></section>${faq}`;
document.body.insertAdjacentHTML(
  "beforeend",
  `<header><div class="wrap">${brand}<nav id="nav"><a href="${root}#about">О катке</a><a href="${root}#services">Услуги</a><a href="${root}#team">Команда</a><a href="#schedule">Расписание</a><a href="${root}#map">Как добраться</a><a href="#faq">FAQ</a></nav>
<a href="${url}" class="mini">Инструктор ${arrow}</a><button aria-controls="nav" aria-expanded="false" aria-label="Меню">${svg("M2 8H22M2 16H22")}</button></div></header>
<main>${profile ? instructor() : home()}</main><footer><div class="wrap">${brand}<p>Зимний сезон 2026/27<br>«Монолёд» — художественный пародийный проект. Проект не связан с реальными катками и городскими учреждениями. Персонажи, организация и расписание вымышлены. Заявки и платежи не принимаются.</p>${extras.skate ? `<button class="boot" aria-label="Пустить конёк">${svg("M4 3H11Q10 10 20 11L21 15H4ZM7 15V20M17 15V20M2 20H19L22 18M8 7H12M10 10H14")}</button>` : ""}</div></footer>
<aside role="status" hidden></aside><dialog aria-labelledby="heading"><div class="top"><b></b><button aria-label="Закрыть">×</button></div><div id="scene"></div></dialog>`,
);
const menu = $("[aria-controls]"),
  dialog = $("dialog"),
  scene = $("#scene");
function toggle(on) {
  menu.setAttribute("aria-expanded", on);
  $("nav").classList.toggle("open", on);
}
menu.onclick = () => toggle(!$(".open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $(".open")) {
    toggle(false);
    menu.focus();
  }
});
const reactions = observe(dialog, profile);
function show(label, html) {
  $(".top b").textContent = label;
  scene.innerHTML = html;
  if (!dialog.open) {
    reactions.hide();
    dialog.showModal();
  }
  dialog.scrollTop = 0;
  const title = $("#heading");
  title.tabIndex = -1;
  title.focus({ preventScroll: true });
}
$(".top button").onclick = () => dialog.close();
let taps = 0;
document.addEventListener("click", async (e) => {
  const t = e.target.closest("button,a");
  if (!menu.contains(e.target)) toggle(false);
  if (!t) return;
  if (t.hash === "#schedule") reactions.schedule();
  if (t.hasAttribute("data-person")) {
    const s = staff[t.dataset.person];
    reactions.discover();
    show(
      "Команда катка",
      `${photo(s.id, "hero")}<h2 id="heading">${s.name}</h2><b>${s.role}</b><p>${s.bio}</p>${action}`,
    );
  }
  if (t.matches("[data-book],[data-chat]")) {
    const { start } = await import("./scenes.js");
    start({ dialog, scene, show, photo }, t.hasAttribute("data-chat"));
  }
  if (t.matches(".portrait")) reactions.tap(t.querySelector("[role=status]"), ++taps);
  if (t.closest(".side")) {
    const positions = Array.from(
      t.parentNode.children,
      (el) => el.getBoundingClientRect().left,
    );
    t.parentNode.classList.toggle("reverse");
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      Array.from(t.parentNode.children).forEach((el, i) =>
        el.animate(
          [
            {
              transform:
                "translateX(" +
                (positions[i] - el.getBoundingClientRect().left) +
                "px)",
            },
            { transform: "none" },
          ],
          280,
        ),
      );
    t.parentNode.nextElementSibling.textContent = sideReply;
  }
  if (t.closest(".video")) {
    const actual = t === t.parentNode.lastElementChild;
    $(".video svg").outerHTML = pose(actual ? 0 : 5);
    t.parentNode.nextElementSibling.textContent = actual ? videoReply : "";
  }
  if (
    t.matches(".boot") &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    const trail = document.createElement("i");
    trail.className = "trail";
    t.parentNode.append(trail);
    trail.animate(
      [
        { transform: "rotate(9deg) scaleX(0)" },
        { transform: "rotate(9deg) scaleX(1)", opacity: 1, offset: 0.6 },
        { opacity: 0 },
      ],
      850,
    ).onfinish = () => trail.remove();
    t.animate(
      [
        { transform: "none" },
        {
          transform: "translate(-32vw,-60px) rotate(-320deg)",
          opacity: 1,
          offset: 0.7,
        },
        { transform: "translate(-40vw,-30px) rotate(-360deg)", opacity: 0 },
      ],
      850,
    );
    for (let i = 0; i < 14; i++) {
      const chip = document.createElement("i");
      t.parentNode.append(chip);
      chip.animate(
        [
          { transform: "none" },
          {
            transform: `translate(-${i * 2.7}vw,-${Math.random() * 65}px) scale(${(i % 3) + 1})`,
            opacity: 0,
          },
        ],
        850,
      ).onfinish = () => chip.remove();
    }
  }
});
if ($("select"))
  $("select").onchange = (e) =>
    (e.target.nextElementSibling.textContent =
      replies[e.target.selectedIndex - 1]);

if (location.hash)
  document.getElementById(location.hash.slice(1))?.scrollIntoView();

// Цена видна сразу. Реакция тренера следует за просмотром судейских оценок.
if ($(".marks") && "IntersectionObserver" in window) {
  let viewed = false;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio >= 0.8 && !viewed) {
      viewed = true;
      reactions.say("open");
    } else if (viewed && !entry.isIntersecting) {
      viewed = false;
      reactions.say("close");
    }
  }, {threshold: [0, 0.8]});
  observer.observe($(".marks"));
}
