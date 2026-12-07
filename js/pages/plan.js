/* =========================================================
   pages/plan.js — the weekly schedule
   Route: #/plan
   ---------------------------------------------------------
   Each day is one of:
     workout (a starter or one of yours) · cardio · walk ·
     stretch · rest · "" (open)
   corely gently reminds you if there's no rest day.
   ========================================================= */

window.CORELY = window.CORELY || {};
CORELY.pages = CORELY.pages || {};

(function () {
  const U = CORELY.u;
  const { icon, $, $$, esc, toast } = U;
  const store = CORELY.store;

  // How each kind of day looks
  const KINDS = {
    cardio:  { label: "Cardio day", icon: "heart", hint: "A run, dance, sports, a bike ride, or a cardio workout." },
    walk:    { label: "Walk", icon: "walk", hint: "An easy walk outside. Fresh air counts too." },
    stretch: { label: "Gentle stretch", icon: "leaf", hint: "Slow stretching or yoga. Great after a meal." },
    rest:    { label: "Rest day", icon: "moon", hint: "Recover, sleep well, refuel. This is where strength is built." },
    "":      { label: "Open", icon: "spark", hint: "Nothing planned. Do whatever feels good." }
  };

  // What one day's plan says, in words
  function describe(entry) {
    entry = entry || { type: "" };
    if (entry.type === "workout") {
      const w = U.workoutById(entry.workoutId);
      if (w) return { label: w.name, icon: "spark", hint: `Core workout · about ${U.minutes(U.workoutSeconds(w))}`, workout: w };
      return KINDS[""];
    }
    return KINDS[entry.type] || KINDS[""];
  }

  // Dates finished this week, e.g. { "2026-12-01": true }
  function doneThisWeek() {
    const start = U.weekStart(), out = {};
    store.get().done.forEach(x => { if (x.date >= start) out[x.date] = true; });
    return out;
  }
  // Date key for a weekday in the current week
  function dateOf(dayIndex) {
    const d = new Date();
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + dayIndex);
    return U.dayKey(d);
  }

  function options(entry) {
    const sel = v => (v === (entry.type === "workout" ? "w:" + entry.workoutId : entry.type) ? " selected" : "");
    const mine = store.get().workouts;
    return `
      <option value=""${sel("")}>Open</option>
      <optgroup label="Core workouts">
        ${mine.map(w => `<option value="w:${esc(w.id)}"${sel("w:" + w.id)}>${esc(w.name)} (yours)</option>`).join("")}
        ${CORELY.STARTERS.map(w => `<option value="w:${w.id}"${sel("w:" + w.id)}>${esc(w.name)} · ${U.levelWord(w.level)}</option>`).join("")}
      </optgroup>
      <optgroup label="Other days">
        <option value="cardio"${sel("cardio")}>Cardio day</option>
        <option value="walk"${sel("walk")}>Walk</option>
        <option value="stretch"${sel("stretch")}>Gentle stretch</option>
        <option value="rest"${sel("rest")}>Rest day</option>
      </optgroup>`;
  }

  function render(view) {
    const s = store.get().schedule;
    const today = U.todayKey();
    const done = doneThisWeek();
    const hasRest = U.DAYS.some(d => s[d] && s[d].type === "rest");
    const counts = { workout: 0, cardio: 0, walk: 0, rest: 0 };
    U.DAYS.forEach(d => { const t = s[d] && s[d].type; if (t in counts) counts[t]++; });

    view.innerHTML = `<section class="page fade-in">
      <header class="page-head">
        <p class="eyebrow">your week</p>
        <h1>Weekly plan</h1>
        <p class="muted">A good mix: a few core days, some cardio, walking, and at least one rest day. <a href="#/learn">Why?</a></p>
      </header>

      <div class="plan-summary card">
        <span>${icon("spark")} ${counts.workout} core</span>
        <span>${icon("heart")} ${counts.cardio} cardio</span>
        <span>${icon("walk")} ${counts.walk} walk</span>
        <span>${icon("moon")} ${counts.rest} rest</span>
      </div>
      ${hasRest ? "" : `<p class="note-warn" role="status">${icon("moon")} Add at least one rest day. Recovery is part of getting stronger.</p>`}

      <ol class="plan-list">
        ${U.DAYS.map((day, i) => {
          const entry = s[day] || { type: "" };
          const info = describe(entry);
          const isToday = day === today;
          const didIt = done[dateOf(i)];
          return `<li class="card plan-day${isToday ? " today" : ""} kind-${entry.type || "open"}">
            <div class="plan-day-head">
              <span class="plan-ic">${icon(info.icon)}</span>
              <div>
                <h3>${U.DAY_NAMES[day]}${isToday ? ` <span class="today-pill">today</span>` : ""}${didIt ? ` <span class="done-pill">${icon("check")} moved</span>` : ""}</h3>
                <p class="small muted">${esc(info.hint)}</p>
              </div>
            </div>
            <label class="sr-only" for="day-${day}">Plan for ${U.DAY_NAMES[day]}</label>
            <select id="day-${day}" data-day="${day}">${options(entry)}</select>
            ${info.workout && isToday ? `<a class="btn block" href="#/play/${esc(info.workout.id)}">${icon("play")} Start today's workout</a>` : ""}
          </li>`;
        }).join("")}
      </ol>

      <div class="wd-actions">
        <button type="button" class="btn soft" id="suggested">${icon("spark")} Use the suggested week</button>
      </div>
    </section>`;

    $$("select[data-day]", view).forEach(sel => sel.addEventListener("change", () => {
      const v = sel.value;
      store.update(d => {
        d.schedule[sel.dataset.day] = v.startsWith("w:") ? { type: "workout", workoutId: v.slice(2) } : { type: v };
      });
      render(view);
      $(`#day-${sel.dataset.day}`, view).focus();
    }));
    $("#suggested", view).addEventListener("click", () => {
      if (!confirm("Replace your plan with the suggested week?")) return;
      store.update(d => { d.schedule = JSON.parse(JSON.stringify(store.SUGGESTED_WEEK)); });
      render(view);
      toast("Suggested week added");
    });
  }

  CORELY.pages.plan = { render, describe };
})();
