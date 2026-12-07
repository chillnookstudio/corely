/* =========================================================
   play.js — full-screen, distraction-free workout mode
   Route: #/play/<workout-id>
   ---------------------------------------------------------
   A workout becomes a list of "steps":
     ready (5 s) → move → rest → move → rest → … → done
   Side moves (side plank, hip dips) become two steps:
   left side, then right side.
   The timer counts from real clock time, so it stays accurate
   even if the phone is slow or the tab is busy.
   ========================================================= */

window.CORELY = window.CORELY || {};

(function () {
  const U = CORELY.u;
  const { icon, $, esc, moveById } = U;
  const store = CORELY.store;
  const S = CORELY.sound;

  const READY_SECS = 5;
  const RING_R = 88;
  const RING_LEN = 2 * Math.PI * RING_R;

  let state = null;     // the running workout
  let timer = null;     // setInterval id
  let wakeLock = null;  // keeps the screen on

  /* ---------- turn a workout into steps ---------- */
  function buildSteps(w) {
    const moves = [];
    for (let r = 1; r <= (w.rounds || 1); r++) {
      w.items.forEach(it => {
        const m = moveById(it.move);
        if (!m) return;
        const secs = it.work || w.work;
        if (m.sides) {
          moves.push({ kind: "work", move: m, secs, side: "Left side", round: r });
          moves.push({ kind: "work", move: m, secs, side: "Right side", round: r, noRestBefore: true });
        } else {
          moves.push({ kind: "work", move: m, secs, round: r });
        }
      });
    }
    const steps = [{ kind: "ready", secs: READY_SECS, move: moves[0].move }];
    moves.forEach((st, i) => {
      // a short 5 s switch between sides instead of a full rest
      if (i > 0 && st.noRestBefore) steps.push({ kind: "rest", secs: 5, label: "Switch sides", move: st.move });
      else if (i > 0 && w.rest > 0) steps.push({ kind: "rest", secs: w.rest, move: st.move });
      steps.push(st);
    });
    return steps;
  }

  /* ---------- open / close ---------- */
  function open(id) {
    const w = U.workoutById(id);
    const el = $("#play");
    if (!w || !w.items.some(it => moveById(it.move))) { location.hash = "#/workouts"; return; }
    stopTimer();
    const steps = buildSteps(w);
    state = {
      w, steps, i: 0, paused: true, started: false,
      remaining: steps[0].secs, endsAt: 0,
      totalWork: steps.filter(s => s.kind === "work").reduce((t, s) => t + s.secs, 0),
      startedAt: 0, lastTick: null
    };
    el.hidden = false;
    document.body.classList.add("playing");
    drawIntro();
    $(".play-start", el).focus();
  }

  function close() {
    stopTimer();
    releaseWake();
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    state = null;
    const el = $("#play");
    el.hidden = true;
    el.innerHTML = "";
    document.body.classList.remove("playing");
  }

  /* ---------- screens ---------- */
  // Before starting: a calm overview + big Start button
  function drawIntro() {
    const { w, steps } = state;
    const first = steps[0].move;
    $("#play").innerHTML = `<div class="play-inner intro fade-in">
      ${topBar()}
      <div class="play-art">${CORELY.art.figure(first.pose, first.category)}</div>
      <p class="eyebrow">ready when you are</p>
      <h1 class="play-title">${esc(w.name)}</h1>
      <p class="muted">${w.items.length} moves · ${w.rounds || 1} round${(w.rounds || 1) > 1 ? "s" : ""} · about ${U.minutes(U.workoutSeconds(w))}</p>
      <p class="small muted play-tip">Have some water nearby. Stop any move that hurts.</p>
      <button type="button" class="btn big play-start">${icon("play")} Start</button>
    </div>`;
    bindTop();
    $(".play-start").addEventListener("click", begin);
  }

  function topBar(progress) {
    const muted = store.get().settings.muted;
    return `<div class="play-top">
      <button type="button" class="icon-btn" data-act="exit" aria-label="End workout">${icon("close")}</button>
      <span class="play-progress">${progress || ""}</span>
      <button type="button" class="icon-btn" data-act="mute" aria-pressed="${muted}" aria-label="${muted ? "Turn sound on" : "Mute sound"}">${icon(muted ? "mute" : "sound")}</button>
    </div>`;
  }

  function bindTop() {
    const el = $("#play");
    $('[data-act="exit"]', el).addEventListener("click", askExit);
    $('[data-act="mute"]', el).addEventListener("click", e => {
      store.update(d => { d.settings.muted = !d.settings.muted; });
      const m = store.get().settings.muted;
      const b = e.currentTarget;
      b.setAttribute("aria-pressed", m);
      b.setAttribute("aria-label", m ? "Turn sound on" : "Mute sound");
      b.innerHTML = icon(m ? "mute" : "sound");
    });
  }

  // The main timer screen (built once, then updated every tick)
  function drawPlayer() {
    $("#play").innerHTML = `<div class="play-inner player">
      ${topBar()}
      <p class="phase" id="p-phase"></p>
      <h1 class="play-title" id="p-name"></h1>
      <p class="side-label" id="p-side"></p>
      <div class="play-stage">
        <div class="play-art small-art" id="p-art"></div>
        <div class="ring-wrap">
          <svg viewBox="0 0 200 200" class="ring" aria-hidden="true">
            <circle cx="100" cy="100" r="${RING_R}" class="ring-track"/>
            <circle cx="100" cy="100" r="${RING_R}" class="ring-fill" id="p-ring"
              stroke-dasharray="${RING_LEN.toFixed(1)}" stroke-dashoffset="0" transform="rotate(-90 100 100)"/>
          </svg>
          <div class="ring-time" id="p-time" role="timer" aria-live="off"></div>
        </div>
      </div>
      <p class="next-up" id="p-next"></p>
      <div class="play-controls">
        <button type="button" class="icon-btn big-ctl" data-act="prev" aria-label="Previous">${icon("prev")}</button>
        <button type="button" class="pause-btn" data-act="pause" aria-label="Pause">${icon("pause")}</button>
        <button type="button" class="icon-btn big-ctl" data-act="skip" aria-label="Skip">${icon("next")}</button>
      </div>
      <p class="sr-only" id="p-announce" aria-live="assertive"></p>
    </div>`;
    bindTop();
    const el = $("#play");
    $('[data-act="pause"]', el).addEventListener("click", togglePause);
    $('[data-act="skip"]', el).addEventListener("click", () => go(state.i + 1));
    $('[data-act="prev"]', el).addEventListener("click", () => go(Math.max(0, state.i - (state.remaining < state.steps[state.i].secs - 2 ? 0 : 1))));
  }

  // Fill the player with the current step
  function showStep() {
    const st = state.steps[state.i];
    const el = $("#play");
    const phase = st.kind === "ready" ? "Get ready" : st.kind === "rest" ? (st.label || "Rest") : "Move";
    el.dataset.phase = st.kind;
    $("#p-phase").textContent = phase + (st.round && state.w.rounds > 1 ? ` · round ${st.round} of ${state.w.rounds}` : "");
    $("#p-name").textContent = st.kind === "work" ? st.move.name : st.kind === "rest" ? "Breathe" : st.move.name;
    $("#p-side").textContent = st.side || (st.kind === "ready" ? "Get into position" : st.kind === "rest" ? `Up next: ${st.move.name}` : "");
    $("#p-art").innerHTML = CORELY.art.figure(st.move.pose, st.move.category);

    // "Next up" bar during a move
    const nextWork = state.steps.slice(state.i + 1).find(s => s.kind === "work");
    $("#p-next").innerHTML = st.kind === "work"
      ? (nextWork ? `<span class="muted">Next</span> <strong>${esc(nextWork.move.name)}</strong>${nextWork.side ? ` · ${nextWork.side}` : ""}` : `<strong>Last one. You've got this.</strong>`)
      : `<span class="muted">Tip</span> ${esc(st.move.tips[0])}`;

    const workSteps = state.steps.filter(s => s.kind === "work");
    const n = state.steps.slice(0, state.i + 1).filter(s => s.kind === "work").length;
    $(".play-progress").textContent = `${Math.max(1, n)} / ${workSteps.length}`;
    $("#p-announce").textContent = `${phase}: ${$("#p-name").textContent}. ${st.secs} seconds.`;
    paint();
  }

  // Update the number and ring
  function paint() {
    const st = state.steps[state.i];
    const secs = Math.ceil(state.remaining);
    $("#p-time").textContent = secs >= 60 ? U.mmss(secs) : String(secs);
    const frac = Math.max(0, Math.min(1, state.remaining / st.secs));
    $("#p-ring").style.strokeDashoffset = (RING_LEN * (1 - frac)).toFixed(1);
  }

  /* ---------- timer ---------- */
  function begin() {
    S.unlock();                       // sound needs a tap first
    requestWake();
    const el = $("#play");
    if (el.requestFullscreen && !document.fullscreenElement) el.requestFullscreen().catch(() => {});
    state.started = true;
    state.startedAt = Date.now();
    drawPlayer();
    go(0);
  }

  function go(i) {
    if (i >= state.steps.length) return finish();
    state.i = i;
    state.remaining = state.steps[i].secs;
    state.lastTick = null;
    showStep();
    const kind = state.steps[i].kind;
    if (kind === "work") { S.play("go"); S.buzz([120, 60, 120]); }
    else if (kind === "rest") { S.play("rest"); S.buzz(200); }
    resume();
  }

  function resume() {
    state.paused = false;
    state.endsAt = Date.now() + state.remaining * 1000;
    stopTimer();
    timer = setInterval(tick, 100);
    setPauseButton();
  }

  function tick() {
    state.remaining = Math.max(0, (state.endsAt - Date.now()) / 1000);
    const whole = Math.ceil(state.remaining);
    // soft ticks in the last 3 seconds of a move or rest
    if (whole <= 3 && whole > 0 && whole !== state.lastTick) { state.lastTick = whole; S.play("tick"); }
    paint();
    if (state.remaining <= 0) go(state.i + 1);
  }

  function togglePause() {
    if (state.paused) { resume(); }
    else {
      state.paused = true;
      state.remaining = Math.max(0, (state.endsAt - Date.now()) / 1000);
      stopTimer();
      setPauseButton();
    }
  }
  function setPauseButton() {
    const b = $('[data-act="pause"]');
    if (!b) return;
    b.innerHTML = icon(state.paused ? "play" : "pause");
    b.setAttribute("aria-label", state.paused ? "Resume" : "Pause");
    $("#play").classList.toggle("is-paused", state.paused);
  }
  function stopTimer() { clearInterval(timer); timer = null; }

  /* ---------- exit ---------- */
  function askExit() {
    if (!state || !state.started) { leave(); return; }
    const wasPaused = state.paused;
    if (!wasPaused) togglePause();
    const box = document.createElement("div");
    box.className = "play-sheet fade-in";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "End workout?");
    box.innerHTML = `<div class="sheet-card">
      <h2>End this workout?</h2>
      <p class="muted">Whatever you did today still counts.</p>
      <button type="button" class="btn block" data-sheet="keep">Keep going</button>
      <button type="button" class="btn soft block" data-sheet="end">End workout</button>
    </div>`;
    $("#play").appendChild(box);
    $('[data-sheet="keep"]', box).focus();
    box.addEventListener("click", e => {
      const a = e.target.closest("[data-sheet]");
      if (!a) return;
      box.remove();
      if (a.dataset.sheet === "end") leave();
      else if (!wasPaused) togglePause();
    });
  }
  // Go back to where the workout was opened from
  function leave() {
    const id = state && state.w.id;
    close();
    location.hash = id ? `#/workouts/${id}` : "#/";
  }

  /* ---------- the end ---------- */
  function finish() {
    stopTimer();
    releaseWake();
    S.play("done");
    S.buzz([100, 80, 100, 80, 240]);
    const w = state.w;
    const secs = Math.round((Date.now() - state.startedAt) / 1000);
    store.update(d => {
      d.done.push({ date: U.dayKey(), workoutId: w.id, name: w.name, seconds: secs });
      if (d.done.length > 500) d.done = d.done.slice(-500); // keep the list small
    });
    const lines = ["Strong work today.", "That's another brick in the foundation.", "Your future self says thank you.", "Steady, strong, and done."];
    $("#play").dataset.phase = "done";
    $("#play").innerHTML = `<div class="play-inner done fade-in">
      <div class="done-burst" aria-hidden="true">${icon("spark")}</div>
      <p class="eyebrow">workout complete</p>
      <h1 class="play-title">You did it.</h1>
      <p class="lead serif-italic">${lines[Math.floor(Math.random() * lines.length)]}</p>
      <div class="done-stats">
        <div><strong>${U.mmss(secs)}</strong><span>time</span></div>
        <div><strong>${w.items.length}</strong><span>moves</span></div>
        <div><strong>${w.rounds || 1}</strong><span>round${(w.rounds || 1) > 1 ? "s" : ""}</span></div>
      </div>
      <p class="small muted">Drink some water, and maybe stretch for a minute or two.</p>
      <button type="button" class="btn big block" data-done="home">Done</button>
      <button type="button" class="btn soft block" data-done="again">Do it again</button>
    </div>`;
    $('[data-done="home"]').focus();
    $('[data-done="home"]').addEventListener("click", () => { close(); location.hash = "#/"; });
    $('[data-done="again"]').addEventListener("click", () => open(w.id));
  }

  /* ---------- keep the screen awake ---------- */
  async function requestWake() {
    try { if ("wakeLock" in navigator) wakeLock = await navigator.wakeLock.request("screen"); }
    catch (e) { wakeLock = null; }
  }
  function releaseWake() { if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; } }
  // The lock drops when you switch apps, so ask again when you come back
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && state && state.started && !state.paused) requestWake();
  });

  // Keyboard: space = pause, → = skip, Esc = exit
  document.addEventListener("keydown", e => {
    if (!state || !state.started || $(".play-sheet")) return;
    if (!$("#p-time")) return; // not on the timer screen
    if (e.key === " ") { e.preventDefault(); togglePause(); }
    else if (e.key === "ArrowRight") go(state.i + 1);
    else if (e.key === "Escape") askExit();
  });

  CORELY.play = { open, close, isOpen: () => !!state, buildSteps };
})();
