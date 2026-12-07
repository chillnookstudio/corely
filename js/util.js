/* =========================================================
   util.js — small helpers used everywhere
   ========================================================= */

window.CORELY = window.CORELY || {};

(function () {
  /* ---------- Icons (simple line icons, drawn for corely) ---------- */
  const ICONS = {
    home: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    moves: '<circle cx="12" cy="5" r="2.2"/><path d="M12 8v6M7 11l5-2 5 2M9 21l3-7 3 7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    pause: '<path d="M8.5 5v14M15.5 5v14"/>',
    next: '<path d="M6 5.5v13l9-6.5zM18 5v14"/>',
    prev: '<path d="M18 5.5v13l-9-6.5zM6 5v14"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    sound: '<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    mute: '<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
    grip: '<circle cx="9" cy="6" r="1.3"/><circle cx="15" cy="6" r="1.3"/><circle cx="9" cy="12" r="1.3"/><circle cx="15" cy="12" r="1.3"/><circle cx="9" cy="18" r="1.3"/><circle cx="15" cy="18" r="1.3"/>',
    up: '<path d="M6 14l6-6 6 6"/>',
    down: '<path d="M6 10l6 6 6-6"/>',
    trash: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    spark: '<path d="M12 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7z"/>',
    walk: '<circle cx="13" cy="4.5" r="2"/><path d="M10 21l2.5-6.5L15 17v4M12.5 14.5L13 9l-3.5 2.5V15M13 9l3 3.5h3"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    moon: '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19l7-7"/>',
    download: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
  };
  function icon(name, cls) {
    return `<svg viewBox="0 0 24 24" class="ic ${cls || ""}" aria-hidden="true" focusable="false">${ICONS[name] || ""}</svg>`;
  }

  /* ---------- DOM helpers ---------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  // Escape text before putting it into HTML (protects against odd names)
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------- Time formatting ---------- */
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.max(0, Math.round(s % 60))).padStart(2, "0")}`;
  function minutes(totalSec) {
    const m = Math.round(totalSec / 60);
    return m < 1 ? "under 1 min" : `${m} min`;
  }

  /* ---------- Moves & workouts ---------- */
  const moveById = id => CORELY.MOVES.find(m => m.id === id);
  const levelWord = l => ({ easy: "Easy", medium: "Medium", hard: "Hard" }[l] || l);

  // Every workout the user can play: starters + their own
  function allWorkouts() {
    return CORELY.STARTERS.concat(CORELY.store.get().workouts);
  }
  const workoutById = id => allWorkouts().find(w => w.id === id);
  const isStarter = w => String(w.id).startsWith("starter-");

  // Seconds a single item takes (side moves count twice)
  function itemWork(w, item) {
    const m = moveById(item.move);
    const secs = item.work || w.work;
    return m && m.sides ? secs * 2 : secs;
  }

  // Total length of a workout, including rest (none after the very last move)
  function workoutSeconds(w) {
    const items = w.items.filter(it => moveById(it.move));
    if (!items.length) return 0;
    const perRound = items.reduce((t, it) => t + itemWork(w, it), 0);
    const rests = items.length * (w.rounds || 1) - 1;
    // side moves also get a 5-second "switch sides" pause (see play.js)
    const switches = items.filter(it => moveById(it.move).sides).length * 5;
    return (perRound + switches) * (w.rounds || 1) + rests * (w.rest || 0);
  }

  // A workout's overall level: the hardest level among its moves
  function workoutLevel(w) {
    if (w.level) return w.level;
    const order = ["easy", "medium", "hard"];
    let lvl = 0;
    w.items.forEach(it => { const m = moveById(it.move); if (m) lvl = Math.max(lvl, order.indexOf(m.level)); });
    return order[lvl];
  }

  /* ---------- Dates ---------- */
  // Local date as "2026-12-06" (not UTC, so it matches the user's day)
  function dayKey(d) {
    d = d || new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  const DAY_NAMES = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };
  const todayKey = () => DAYS[(new Date().getDay() + 6) % 7]; // JS weeks start Sunday; ours start Monday
  // Monday of the current week, as a date key
  function weekStart() {
    const d = new Date();
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return dayKey(d);
  }

  const uid = () => "w" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  CORELY.u = {
    icon, $, $$, esc, toast, mmss, minutes, moveById, levelWord, allWorkouts, workoutById,
    isStarter, itemWork, workoutSeconds, workoutLevel, dayKey, DAYS, DAY_NAMES, todayKey, weekStart, uid
  };
})();
