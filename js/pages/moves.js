/* =========================================================
   pages/moves.js — the move library + one move's detail page
   Routes: #/moves   and   #/moves/<move-id>
   ========================================================= */

window.CORELY = window.CORELY || {};
CORELY.pages = CORELY.pages || {};

(function () {
  const { icon, $, $$, esc, moveById, levelWord, toast } = CORELY.u;

  // Remember the filters while the app is open
  const filter = { cat: "all", level: "all", q: "" };

  const timeRange = m => `${m.time.min}–${m.time.max} s${m.sides ? " each side" : ""}`;

  // Little tags under a move's name
  function tags(m) {
    return `<span class="tag ${m.level}">${levelWord(m.level)}</span>` +
      (m.category === "cardio" ? ` <span class="tag cardio">Cardio</span>` : ` <span class="tag">Core</span>`);
  }

  // One card in the grid. Used by the library and the builder.
  function moveCard(m, extra) {
    return `<li class="move-card">
      <a href="#/moves/${m.id}" class="move-link">
        <div class="move-art">${CORELY.art.figure(m.pose, m.category)}</div>
        <div class="move-info">
          <h3 class="move-name">${esc(m.name)}</h3>
          <div class="move-tags">${tags(m)}</div>
          <p class="move-time">${icon("clock")} ${timeRange(m)}</p>
        </div>
      </a>${extra || ""}
    </li>`;
  }

  function matches(m) {
    const q = filter.q.trim().toLowerCase();
    return (filter.cat === "all" || m.category === filter.cat) &&
      (filter.level === "all" || m.level === filter.level) &&
      (!q || m.name.toLowerCase().includes(q));
  }

  // The filter chips + search box (shared with the builder's move picker)
  function filtersHTML() {
    const chip = (group, val, label) =>
      `<button type="button" class="chip" data-f="${group}" data-v="${val}" aria-pressed="${filter[group] === val}">${label}</button>`;
    return `<div class="filters">
      <label class="sr-only" for="move-search">Search moves</label>
      <input id="move-search" type="text" placeholder="Search moves…" value="${esc(filter.q)}" autocomplete="off">
      <div class="chips" role="group" aria-label="Type">${chip("cat", "all", "All")}${chip("cat", "core", "Core")}${chip("cat", "cardio", "Cardio")}</div>
      <div class="chips" role="group" aria-label="Difficulty">${chip("level", "all", "Any level")}${chip("level", "easy", "Easy")}${chip("level", "medium", "Medium")}${chip("level", "hard", "Hard")}</div>
    </div>`;
  }

  // Wire up filters. `redraw` repaints just the grid.
  function bindFilters(root, redraw) {
    $$(".chip[data-f]", root).forEach(b => b.addEventListener("click", () => {
      filter[b.dataset.f] = b.dataset.v;
      $$(`.chip[data-f="${b.dataset.f}"]`, root).forEach(c => c.setAttribute("aria-pressed", c === b));
      redraw();
    }));
    $("#move-search", root).addEventListener("input", e => { filter.q = e.target.value; redraw(); });
  }

  /* ---------- #/moves ---------- */
  function list(view) {
    view.innerHTML = `<section class="page fade-in">
      <header class="page-head">
        <p class="eyebrow">the library</p>
        <h1>Moves</h1>
        <p class="muted">${CORELY.MOVES.length} no-equipment moves you can do at home. Tap one to see how.</p>
      </header>
      ${filtersHTML()}
      <ul class="move-grid" id="move-grid"></ul>
    </section>`;
    const grid = $("#move-grid", view);
    const draw = () => {
      const ms = CORELY.MOVES.filter(matches);
      grid.innerHTML = ms.length ? ms.map(m => moveCard(m)).join("") : `<li class="empty">No moves match. Try another filter.</li>`;
    };
    bindFilters(view, draw);
    draw();
  }

  /* ---------- #/moves/<id> ---------- */
  function detail(view, id) {
    const m = moveById(id);
    if (!m) { location.hash = "#/moves"; return; }
    const names = keys => keys.map(k => `<li>${esc((CORELY.MUSCLES[k] || { label: k }).label)}</li>`).join("");
    view.innerHTML = `<article class="page move-detail fade-in">
      <a class="back" href="#/moves">${icon("up", "rot-left")} All moves</a>
      <div class="detail-art card">${CORELY.art.figure(m.pose, m.category)}</div>
      <header class="detail-head">
        <h1>${esc(m.name)}</h1>
        <div class="move-tags">${tags(m)}</div>
        <p class="rec-time">${icon("clock")} Recommended: <strong>${timeRange(m)}</strong></p>
      </header>

      <div class="detail-grid">
        <section class="card">
          <h2>How to</h2>
          <ol class="steps">${m.howTo.map(s => `<li>${esc(s)}</li>`).join("")}</ol>
        </section>
        <section class="card">
          <h2>Form tips</h2>
          <ul class="tips">${m.tips.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
        </section>
        <section class="card muscles">
          <h2>Muscles worked</h2>
          ${CORELY.art.bodyChart(m.muscles)}
          <div class="legend">
            <div><span class="dot primary"></span><strong>Mainly</strong><ul>${names(m.muscles.primary)}</ul></div>
            ${m.muscles.secondary.length ? `<div><span class="dot secondary"></span><strong>Also helps</strong><ul>${names(m.muscles.secondary)}</ul></div>` : ""}
          </div>
        </section>
      </div>

      <div class="detail-actions">
        <button class="btn big" type="button" id="add-to-build">${icon("plus")} Add to my workout</button>
      </div>
    </article>`;
    $("#add-to-build", view).addEventListener("click", () => {
      CORELY.builder.addMove(m.id);
      toast(`Added ${m.name} to your workout`);
      // Swap the button for a link to the builder (adding again is still allowed)
      $(".detail-actions", view).innerHTML =
        `<a class="btn big pop" href="#/build">${icon("check")} Added. Open builder</a>
         <button class="btn soft" type="button" id="add-again">Add it again</button>`;
      $("#add-again", view).addEventListener("click", () => {
        CORELY.builder.addMove(m.id);
        toast(`Added ${m.name} again`);
      });
    });
  }

  CORELY.pages.moves = { list, detail };
  CORELY.moveUI = { moveCard, filtersHTML, bindFilters, matches, timeRange, tags };
})();
