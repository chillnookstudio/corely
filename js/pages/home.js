/* =========================================================
   pages/home.js — the welcome page
   Route: #/
   ========================================================= */

window.CORELY = window.CORELY || {};
CORELY.pages = CORELY.pages || {};

(function () {
  const U = CORELY.u;
  const { icon, esc } = U;
  const store = CORELY.store;

  // Same note all day, a new one each day (loops through notes.js)
  function todaysNote() {
    const start = new Date(new Date().getFullYear(), 0, 0);
    const dayOfYear = Math.floor((new Date() - start) / 86400000);
    return CORELY.NOTES[dayOfYear % CORELY.NOTES.length];
  }

  function greeting() {
    const h = new Date().getHours();
    return h < 5 ? "Hi, night owl" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  }

  // Dots for the days you moved this week (a gentle record, never a streak to lose)
  function weekDots() {
    const start = U.weekStart();
    const days = new Set(store.get().done.filter(x => x.date >= start).map(x => x.date));
    const dots = U.DAYS.map((d, i) => {
      const dt = new Date(); dt.setDate(dt.getDate() - ((dt.getDay() + 6) % 7) + i);
      const on = days.has(U.dayKey(dt));
      return `<li class="${on ? "on" : ""}${d === U.todayKey() ? " is-today" : ""}"><span class="sr-only">${U.DAY_NAMES[d]}: ${on ? "moved" : "not yet"}</span><span aria-hidden="true">${U.DAY_NAMES[d][0]}</span></li>`;
    }).join("");
    const n = days.size;
    return `<div class="card week-card">
      <div><h3>This week</h3>
      <p class="small muted">${n ? `You've moved on ${n} day${n > 1 ? "s" : ""} this week. Lovely.` : "A fresh week. Any movement counts."}</p></div>
      <ol class="week-dots">${dots}</ol>
    </div>`;
  }

  function todayCard() {
    const entry = store.get().schedule[U.todayKey()];
    const info = CORELY.pages.plan.describe(entry);
    const action = info.workout
      ? `<a class="btn" href="#/play/${esc(info.workout.id)}">${icon("play")} Start</a>`
      : `<a class="btn soft" href="#/plan">See plan</a>`;
    return `<div class="card today-card">
      <span class="plan-ic">${icon(info.icon)}</span>
      <div class="today-text"><p class="eyebrow">today · ${U.DAY_NAMES[U.todayKey()]}</p>
        <h3>${esc(info.label)}</h3><p class="small muted">${esc(info.hint)}</p></div>
      ${action}
    </div>`;
  }

  function render(view) {
    view.innerHTML = `<section class="page home fade-in">
      <header class="hero">
        <p class="eyebrow">${greeting()}</p>
        <h1>Strong, steady,<br><span class="serif-italic">and gently yours.</span></h1>
        <blockquote class="daily-note">
          <span class="note-label">today's note</span>
          <p>${esc(todaysNote())}</p>
        </blockquote>
      </header>

      ${todayCard()}

      <nav class="quick" aria-label="Quick start">
        <a class="quick-tile t-blush" href="#/workouts"><span class="qi">${icon("play")}</span><strong>Start a workout</strong><span class="small">6 starters + yours</span></a>
        <a class="quick-tile t-peach" href="#/build"><span class="qi">${icon("plus")}</span><strong>Build your own</strong><span class="small">pick, time, save</span></a>
        <a class="quick-tile t-lav" href="#/plan"><span class="qi">${icon("calendar")}</span><strong>Weekly plan</strong><span class="small">core, cardio, rest</span></a>
      </nav>

      ${weekDots()}

      <div class="more-links">
        <a class="card more-link" href="#/moves"><strong>Move library</strong><span class="small muted">${CORELY.MOVES.length} moves with how-tos</span></a>
        <a class="card more-link" href="#/learn"><strong>Learn</strong><span class="small muted">research-backed tips</span></a>
        <a class="card more-link" href="#/videos"><strong>Favorite videos</strong><span class="small muted">workouts we love</span></a>
      </div>

      <div data-install>${CORELY.install.card()}</div>

      ${CORELY.pages.about.footer()}
    </section>`;
  }

  CORELY.pages.home = { render };
})();
