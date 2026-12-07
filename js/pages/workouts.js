/* =========================================================
   pages/workouts.js — starter workouts + your saved workouts
   Routes: #/workouts   and   #/workouts/<id>
   ========================================================= */

window.CORELY = window.CORELY || {};
CORELY.pages = CORELY.pages || {};

(function () {
  const U = CORELY.u;
  const { icon, $, esc, moveById, levelWord, toast } = U;
  const store = CORELY.store;

  // One workout card: a few move thumbnails, name, level, length
  function workoutCard(w) {
    const lvl = U.workoutLevel(w);
    const thumbs = w.items.slice(0, 3).map(it => {
      const m = moveById(it.move);
      return m ? `<span class="w-thumb">${CORELY.art.figure(m.pose, m.category)}</span>` : "";
    }).join("");
    return `<li><a class="card w-card" href="#/workouts/${esc(w.id)}">
      <div class="w-thumbs">${thumbs}</div>
      <h3>${esc(w.name)}</h3>
      <p class="w-meta"><span class="tag ${lvl}">${levelWord(lvl)}</span>
        <span>${icon("clock")} ${U.minutes(U.workoutSeconds(w))}</span>
        <span>${w.items.length} moves</span></p>
      ${w.blurb ? `<p class="small muted">${esc(w.blurb)}</p>` : ""}
    </a></li>`;
  }

  /* ---------- #/workouts ---------- */
  function list(view) {
    const mine = store.get().workouts;
    const group = lvl => CORELY.STARTERS.filter(w => w.level === lvl).map(workoutCard).join("");
    view.innerHTML = `<section class="page fade-in">
      <header class="page-head">
        <p class="eyebrow">ready when you are</p>
        <h1>Workouts</h1>
        <p class="muted">Start a starter, or make your own. Every workout opens a calm, full-screen timer.</p>
      </header>

      <section aria-labelledby="h-mine">
        <div class="row-between">
          <h2 id="h-mine">Your workouts</h2>
          <a class="btn soft small-btn" href="#/build">${icon("plus")} New</a>
        </div>
        ${mine.length
          ? `<ul class="w-grid">${mine.map(workoutCard).join("")}</ul>`
          : `<div class="card empty-card"><p><strong>No saved workouts yet.</strong> Build one in a minute, or tap a starter and choose “Make it mine”.</p>
             <a class="btn" href="#/build">${icon("plus")} Build a workout</a></div>`}
      </section>

      <section aria-labelledby="h-starters">
        <h2 id="h-starters">Starter workouts</h2>
        <h3 class="level-head"><span class="tag easy">Easy</span> gentle start</h3>
        <ul class="w-grid">${group("easy")}</ul>
        <h3 class="level-head"><span class="tag medium">Medium</span> steady</h3>
        <ul class="w-grid">${group("medium")}</ul>
        <h3 class="level-head"><span class="tag hard">Hard</span> athletic</h3>
        <ul class="w-grid">${group("hard")}</ul>
      </section>
    </section>`;
  }

  /* ---------- #/workouts/<id> ---------- */
  function detail(view, id) {
    const w = U.workoutById(id);
    if (!w) { location.hash = "#/workouts"; return; }
    const starter = U.isStarter(w);
    const lvl = U.workoutLevel(w);
    const rows = w.items.map((it, i) => {
      const m = moveById(it.move);
      if (!m) return "";
      return `<li><a href="#/moves/${m.id}" class="wd-row">
        <span class="b-num">${i + 1}</span>
        <span class="b-thumb">${CORELY.art.figure(m.pose, m.category)}</span>
        <span class="wd-name">${esc(m.name)}</span>
        <span class="wd-time">${it.work || w.work}s${m.sides ? " each side" : ""}</span>
      </a></li>`;
    }).join("");

    view.innerHTML = `<article class="page fade-in">
      <a class="back" href="#/workouts">${icon("up", "rot-left")} All workouts</a>
      <header class="page-head">
        <p class="eyebrow">${starter ? "starter workout" : "your workout"}</p>
        <h1>${esc(w.name)}</h1>
        ${w.blurb ? `<p class="muted">${esc(w.blurb)}</p>` : ""}
        <p class="w-meta big-meta"><span class="tag ${lvl}">${levelWord(lvl)}</span>
          <span>${icon("clock")} about ${U.minutes(U.workoutSeconds(w))}</span>
          <span>${w.work}s work · ${w.rest}s rest · ${w.rounds || 1} round${(w.rounds || 1) > 1 ? "s" : ""}</span></p>
      </header>

      <a class="btn big block start-btn" href="#/play/${esc(w.id)}">${icon("play")} Start workout</a>

      <section class="card">
        <h2>The moves</h2>
        <ol class="wd-list">${rows}</ol>
        ${(w.rounds || 1) > 1 ? `<p class="small muted">Then repeat for ${w.rounds} rounds in total.</p>` : ""}
      </section>

      <div class="wd-actions">
        ${starter
          ? `<button type="button" class="btn soft" id="make-mine">${icon("copy")} Make it mine</button>`
          : `<a class="btn soft" href="#/build/${esc(w.id)}">${icon("edit")} Edit</a>
             <button type="button" class="btn soft" id="duplicate">${icon("copy")} Duplicate</button>
             <button type="button" class="btn ghost danger" id="delete">${icon("trash")} Delete</button>`}
      </div>
    </article>`;

    const on = (sel, fn) => { const el = $(sel, view); if (el) el.addEventListener("click", fn); };
    const toBuilder = () => {
      const d = store.get().draft;
      if (d && d.items.length && !confirm("Replace the workout you're building with a copy of this one?")) return;
      CORELY.builder.loadInto(w, false);
      location.hash = "#/build";
    };
    on("#make-mine", toBuilder);
    on("#duplicate", toBuilder);
    on("#delete", () => {
      if (!confirm(`Delete “${w.name}”? This can't be undone.`)) return;
      store.update(s => {
        s.workouts = s.workouts.filter(x => x.id !== w.id);
        // Clear it from the weekly plan too
        U.DAYS.forEach(day => { if (s.schedule[day] && s.schedule[day].workoutId === w.id) s.schedule[day] = { type: "" }; });
      });
      toast("Workout deleted");
      location.hash = "#/workouts";
    });
  }

  CORELY.pages.workouts = { list, detail, workoutCard };
})();
