import { delay, reactions } from "./content.js";
export function observe(dialog, profile) {
  const key = "ldinka:coach",
    bubble = document.querySelector("aside");
  let state = { elapsed: 0, depth: 0, seen: [], visits: 0, last: 0 };
  try {
    Object.assign(state, JSON.parse(sessionStorage.getItem(key)));
  } catch {}
  let since = document.hidden ? null : performance.now(),
    previous = scrollY,
    stamp = performance.now(),
    idle,
    threshold,
    clear,
    tap;
  const elapsed = () =>
    state.elapsed + (since === null ? 0 : performance.now() - since);
  function save() {
    try {
      sessionStorage.setItem(
        key,
        JSON.stringify({ ...state, elapsed: elapsed() }),
      );
    } catch {}
  }
  function stage() {
    state.depth = Math.max(
      state.depth,
      scrollY /
        Math.max(1, document.documentElement.scrollHeight - innerHeight),
    );
    const ready = elapsed() >= delay.subtle && state.depth >= 0.3;
    document.body.dataset.stage = state.discovered
      ? "DISCOVERY"
      : ready
        ? "SUBTLE"
        : "NORMAL";
    return ready;
  }
  function hide() {
    clearTimeout(clear);
    clearTimeout(tap);
    const caption = document.querySelector(".portrait span[role]");
    if (caption) caption.textContent = "";
    bubble.hidden = true;
  }
  function say(id) {
    if (
      document.hidden ||
      dialog.open ||
      !stage() ||
      state.seen.includes(id) ||
      Date.now() - state.last < delay.cool
    )
      return;
    state.seen.push(id);
    state.last = Date.now();
    save();
    bubble.textContent = reactions[id];
    bubble.hidden = false;
    clear = setTimeout(hide, delay.show);
  }
  function reset() {
    clearTimeout(idle);
    if (!document.hidden && !dialog.open)
      idle = setTimeout(() => say("idle"), delay.idle);
  }
  function pause() {
    clearTimeout(threshold);
    state.elapsed = elapsed();
    since = null;
    save();
    hide();
    clearTimeout(idle);
    clearTimeout(tap);
  }
  function scheduleThreshold() {
    const remaining = delay.subtle - elapsed();
    if (remaining > 0 && !document.hidden)
      threshold = setTimeout(stage, Math.ceil(remaining) + 1);
  }
  function resume() {
    if (since === null) {
      since = performance.now();
      scheduleThreshold();
      reset();
      say("back");
    }
  }
  document.addEventListener("visibilitychange", () =>
    document.hidden ? pause() : resume(),
  );
  addEventListener("pagehide", pause);
  addEventListener("pageshow", resume);
  for (const event of ["pointerdown", "keydown", "pointermove"])
    addEventListener(event, reset, { passive: true });
  addEventListener(
    "scroll",
    () => {
      const now = performance.now();
      stage();
      reset();
      if (now - stamp < 350 && scrollY - previous > innerHeight * 0.8)
        say("down");
      if (scrollY <= 5 && previous > 100) say("up");
      if (now - stamp > 300 || scrollY <= 5) {
        stamp = now;
        previous = scrollY;
      }
    },
    { passive: true },
  );
  dialog.addEventListener("close", reset);
  function discover() {
    state.discovered = true;
    stage();
    save();
  }
  if (profile) discover();
  scheduleThreshold();
  stage();
  reset();
  return {
    hide,
    say,
    discover,
    schedule() {
      if (++state.visits === 3) say("third");
      save();
    },
    tap(node, count) {
      hide();
      node.textContent = reactions[count === 1 ? "first" : "again"];
      clearTimeout(tap);
      tap = setTimeout(() => (node.textContent = ""), delay.show);
    },
  };
}
