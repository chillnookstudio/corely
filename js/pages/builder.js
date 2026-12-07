/* =========================================================
   pages/builder.js — the workout builder (the heart of corely)
   Routes: #/build        (new / continue the current draft)
           #/build/<id>   (edit one of your saved workouts)
   ---------------------------------------------------------
   The workout being built is the "draft". It's saved to the
   device after every change, so leaving the page or closing
   the app never loses it.
   ========================================================= */

window.CORELY = window.CORELY || {};
CORELY.pages = CORELY.pages || {};

(function () {
  const U = CORELY.u;
  const { icon, $, $$, esc, moveById, toast } = U;
  const store = CORELY.store;

  // Limits for the steppers
  const LIMITS = {
    work: { min: 10, max: 120, step: 5 },
    rest: { min: 0, max: 90, step: 5 },
    rounds: { min: 1, max: 5, step: 1 },
    item: { min: 10, max: 120, step: 5 }
  };
  const clamp = (v, l) => Math.min(l.max, Math.max(l.min, v));
  const key = () => "i" + Math.random().toString(36).slice(2, 9);

  /* ---------- the draft ---------- */
  function blank() {
    return { editingId: null, name: "", work: 30, rest: 20, rounds: 2, items: [] };
  }
  function draft() {
    const d = store.get();
    if (!d.draft) d.draft = blank();
    return d.draft;
  }
  const saveDraft = () => store.update(() => {});

  // Add a move to the end of the draft (used by the library and here)
  function addMove(id) {
    store.update(() => { draft().items.push({ key: key(), move: id, work: null }); });
  }

  // Copy a workout into the draft. keepId = true when editing your own.
  function loadInto(w, keepId) {
    store.update(d => {
      d.draft = {
        editingId: keepId ? w.id : null,
        name: keepId ? w.name : `${w.name} (my version)`,
        work: w.work, rest: w.rest, rounds: w.rounds || 1,
        items: w.items.map(it => ({ key: key(), move: it.move, work: it.work || null }))
      };
    });
  }

  /* ---------- page ---------- */
  function render(view, editId) {
    // Opening #/build/<id>: load that workout (asks first if a different draft has moves)
    if (editId) {
      const w = U.workoutById(editId);
      const cur = draft();
      if (w && !U.isStarter(w) && cur.editingId !== editId) {
        if (!cur.items.length || confirm("Replace the workout you're building with this one?")) loadInto(w, true);
      }
      history.replaceState(null, "", "#/build");
    }
    const d = draft();

    view.innerHTML = `<section class="page builder fade-in">
      <header class="page-head">
        <p class="eyebrow">workout builder</p>
        <h1>${d.editingId ? "Edit your workout" : "Build your workout"}</h1>
        <p class="muted">Pick moves, set your timing, drag to reorder. Saved on this device as you go.</p>
      </header>

      <div class="card build-settings">
        <div class="field">
          <label for="w-name">Workout name</label>
          <input id="w-name" type="text" maxlength="40" placeholder="e.g. Sunday core glow" value="${esc(d.name)}">
        </div>
        <div class="setting-row">
          ${stepper("work", "Work", d.work, "s")}
          ${stepper("rest", "Rest", d.rest, "s")}
          ${stepper("rounds", "Rounds", d.rounds, "×")}
        </div>
      </div>

      <section class="build-list-wrap" aria-labelledby="h-your-moves">
        <div class="row-between">
          <h2 id="h-your-moves">Your moves</h2>
          <button type="button" class="btn ghost small-btn" id="clear-draft">Clear</button>
        </div>
        <ol class="build-list" id="build-list"></ol>
      </section>

      <div class="build-bar" id="build-bar">
        <p id="build-sum" aria-live="polite"></p>
        <button type="button" class="btn" id="save-workout">${icon("check")} Save</button>
      </div>

      <section class="picker" aria-labelledby="h-add">
        <h2 id="h-add">Add moves</h2>
        ${CORELY.moveUI.filtersHTML()}
        <ul class="move-grid picker-grid" id="picker-grid"></ul>
      </section>
    </section>`;

    drawList(view);
    drawPicker(view);
    bind(view);
  }

  // [–] value [+] control for work / rest / rounds
  function stepper(name, label, val, unit) {
    return `<div class="setting">
      <span class="setting-label" id="lbl-${name}">${label}</span>
      <div class="stepper" role="group" aria-labelledby="lbl-${name}">
        <button type="button" class="icon-btn" data-step="${name}" data-dir="-1" aria-label="Less ${label.toLowerCase()}">−</button>
        <output id="out-${name}">${val}${unit}</output>
        <button type="button" class="icon-btn" data-step="${name}" data-dir="1" aria-label="More ${label.toLowerCase()}">+</button>
      </div>
    </div>`;
  }

  /* ---------- your moves list ---------- */
  function drawList(view) {
    const d = draft();
    const list = $("#build-list", view);
    if (!d.items.length) {
      list.innerHTML = `<li class="empty-build">
        <span class="empty-ic">${icon("spark")}</span>
        <p><strong>Nothing here yet.</strong><br>Tap <span class="plus-inline">+</span> on any move below to add it.</p>
      </li>`;
    } else {
      list.innerHTML = d.items.map((it, i) => {
        const m = moveById(it.move);
        if (!m) return "";
        const secs = it.work || d.work;
        return `<li class="b-item" data-key="${it.key}">
          <button type="button" class="grip" aria-label="Drag to reorder ${esc(m.name)}">${icon("grip")}</button>
          <div class="b-thumb">${CORELY.art.figure(m.pose, m.category)}</div>
          <div class="b-main">
            <p class="b-name"><span class="b-num">${i + 1}</span>${esc(m.name)}${m.sides ? ` <small class="muted">each side</small>` : ""}</p>
            <div class="b-controls">
              <div class="stepper mini" role="group" aria-label="${esc(m.name)} time">
                <button type="button" class="icon-btn" data-item-step="-1" aria-label="Shorter">−</button>
                <output>${secs}s</output>
                <button type="button" class="icon-btn" data-item-step="1" aria-label="Longer">+</button>
              </div>
              <span class="b-actions">
                <button type="button" class="icon-btn" data-move="-1" aria-label="Move ${esc(m.name)} up" ${i === 0 ? "disabled" : ""}>${icon("up")}</button>
                <button type="button" class="icon-btn" data-move="1" aria-label="Move ${esc(m.name)} down" ${i === d.items.length - 1 ? "disabled" : ""}>${icon("down")}</button>
                <button type="button" class="icon-btn danger" data-remove aria-label="Remove ${esc(m.name)}">${icon("close")}</button>
              </span>
            </div>
          </div>
        </li>`;
      }).join("");
    }
    summary(view);
  }

  function summary(view) {
    const d = draft();
    const n = d.items.length;
    const secs = U.workoutSeconds(d);
    $("#build-sum", view).innerHTML = n
      ? `<strong>${n} move${n > 1 ? "s" : ""}</strong> · ${d.rounds} round${d.rounds > 1 ? "s" : ""} · ~${U.minutes(secs)}`
      : `<span class="muted">Add a move to begin</span>`;
    $("#save-workout", view).disabled = !n;
    // Little "x2" badges on picker cards for moves already added
    $$(".picker-grid .move-card", view).forEach(c => {
      const count = d.items.filter(it => it.move === c.dataset.id).length;
      const b = $(".count-badge", c);
      b.textContent = count ? `×${count}` : "";
      b.hidden = !count;
    });
  }

  /* ---------- move picker ---------- */
  function drawPicker(view) {
    const grid = $("#picker-grid", view);
    const ms = CORELY.MOVES.filter(CORELY.moveUI.matches);
    grid.innerHTML = ms.length ? ms.map(m =>
      CORELY.moveUI.moveCard(m,
        `<span class="count-badge" hidden></span>
         <button type="button" class="add-btn" data-add="${m.id}" aria-label="Add ${esc(m.name)}">${icon("plus")}</button>`)
        .replace('<li class="move-card">', `<li class="move-card" data-id="${m.id}">`)
    ).join("") : `<li class="empty">No moves match. Try another filter.</li>`;
    summary(view);
  }

  /* ---------- events ---------- */
  function bind(view) {
    const d = () => draft();

    $("#w-name", view).addEventListener("input", e => { d().name = e.target.value; saveDraft(); });

    // Work / rest / rounds steppers
    $$("[data-step]", view).forEach(b => b.addEventListener("click", () => {
      const name = b.dataset.step, l = LIMITS[name];
      store.update(() => { d()[name] = clamp(d()[name] + l.step * Number(b.dataset.dir), l); });
      $(`#out-${name}`, view).textContent = d()[name] + (name === "rounds" ? "×" : "s");
      if (name === "work") drawList(view); else summary(view);
    }));

    // Clicks inside the list: item time, reorder, remove
    $("#build-list", view).addEventListener("click", e => {
      const li = e.target.closest(".b-item");
      if (!li) return;
      const items = d().items;
      const i = items.findIndex(it => it.key === li.dataset.key);
      const btn = e.target.closest("button");
      if (!btn || i < 0) return;

      if (btn.dataset.itemStep) {
        const it = items[i];
        store.update(() => { it.work = clamp((it.work || d().work) + LIMITS.item.step * Number(btn.dataset.itemStep), LIMITS.item); });
        $("output", li).textContent = it.work + "s";
        summary(view);
      } else if (btn.dataset.move) {
        const j = i + Number(btn.dataset.move);
        if (j < 0 || j >= items.length) return;
        store.update(() => { const [it] = items.splice(i, 1); items.splice(j, 0, it); });
        drawList(view);
        // keep keyboard focus on the same button of the moved item
        const moved = $(`.b-item[data-key="${li.dataset.key}"] [data-move="${btn.dataset.move}"]`, view);
        (moved && !moved.disabled ? moved : $(`.b-item[data-key="${li.dataset.key}"] .grip`, view)).focus();
      } else if (btn.hasAttribute("data-remove")) {
        const name = moveById(items[i].move).name;
        li.classList.add("leaving");
        setTimeout(() => { store.update(() => items.splice(i, 1)); drawList(view); }, 180);
        toast(`Removed ${name}`);
      }
    });

    // Drag to reorder (by the grip handle; works with touch and mouse)
    enableDrag(view);

    // Add from the picker
    $("#picker-grid", view).addEventListener("click", e => {
      const b = e.target.closest("[data-add]");
      if (!b) return;
      e.preventDefault();
      addMove(b.dataset.add);
      b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
      drawList(view);
      toast(`Added ${moveById(b.dataset.add).name}`);
    });
    CORELY.moveUI.bindFilters($(".picker", view), () => drawPicker(view));

    $("#clear-draft", view).addEventListener("click", () => {
      if (d().items.length && !confirm("Clear this workout and start fresh?")) return;
      store.update(s => { s.draft = blank(); });
      render(view);
    });

    $("#save-workout", view).addEventListener("click", () => saveWorkout(view));
  }

  function saveWorkout(view) {
    const d = draft();
    if (!d.items.length) return;
    const name = d.name.trim() || "My workout";
    const w = {
      id: d.editingId || U.uid(),
      name, work: d.work, rest: d.rest, rounds: d.rounds,
      items: d.items.map(it => (it.work ? { move: it.move, work: it.work } : { move: it.move })),
      updated: Date.now()
    };
    store.update(s => {
      const i = s.workouts.findIndex(x => x.id === w.id);
      if (i >= 0) s.workouts[i] = w; else s.workouts.unshift(w);
      s.draft = blank();
    });
    toast(`Saved “${name}” ✨`);
    location.hash = `#/workouts/${w.id}`;
  }

  /* ---------- drag to reorder ----------
     Press the grip, then slide up or down. The row moves within
     the list as you pass other rows; the order saves on release. */
  function enableDrag(view) {
    const list = $("#build-list", view);
    list.addEventListener("pointerdown", e => {
      const grip = e.target.closest(".grip");
      if (!grip) return;
      const li = grip.closest(".b-item");
      e.preventDefault();
      grip.setPointerCapture(e.pointerId);
      li.classList.add("dragging");
      let lastY = e.clientY, offset = 0;

      const onMove = ev => {
        offset += ev.clientY - lastY;
        lastY = ev.clientY;
        li.style.transform = `translateY(${offset}px)`;   // CSSOM style is allowed by our CSP
        // Swap with neighbours once we pass their middle
        const prev = li.previousElementSibling, next = li.nextElementSibling;
        if (next && offset > next.offsetHeight / 2) {
          list.insertBefore(next, li); offset -= next.offsetHeight + gap(list);
          li.style.transform = `translateY(${offset}px)`;
        } else if (prev && offset < -prev.offsetHeight / 2) {
          list.insertBefore(li, prev); offset += prev.offsetHeight + gap(list);
          li.style.transform = `translateY(${offset}px)`;
        }
      };
      const onUp = () => {
        grip.removeEventListener("pointermove", onMove);
        grip.removeEventListener("pointerup", onUp);
        grip.removeEventListener("pointercancel", onUp);
        li.classList.remove("dragging");
        li.style.transform = "";
        // Read the new order from the page and save it
        const order = $$(".b-item", list).map(x => x.dataset.key);
        store.update(() => { draft().items.sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key)); });
        drawList(view);
      };
      grip.addEventListener("pointermove", onMove);
      grip.addEventListener("pointerup", onUp);
      grip.addEventListener("pointercancel", onUp);
    });
  }
  const gap = el => parseFloat(getComputedStyle(el).rowGap) || 0;

  CORELY.pages.builder = { render };
  CORELY.builder = { addMove, loadInto };
})();
