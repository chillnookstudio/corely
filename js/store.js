/* =========================================================
   store.js — everything corely saves, on this device only
   ---------------------------------------------------------
   Saved in the browser's localStorage under one key,
   "corely.v1". Nothing is ever sent anywhere.

   Shape:
   {
     workouts: [ { id, name, work, rest, rounds, items:[{move, work?}], updated } ],
     schedule: { mon: { type, workoutId? }, ... }   type = "workout" | "cardio" | "walk" | "stretch" | "rest" | ""
     done:     [ { date: "2026-12-06", workoutId, name, seconds } ]   finished sessions
     draft:    the workout being built right now (so nothing is lost)
     settings: { muted, vibrate }
   }
   ========================================================= */

window.CORELY = window.CORELY || {};

(function () {
  const KEY = "corely.v1";

  // A gentle starting week: 3 core days, 2 cardio, 1 walk, 1 rest
  const SUGGESTED_WEEK = {
    mon: { type: "workout", workoutId: "starter-gentle-glow" },
    tue: { type: "cardio" },
    wed: { type: "workout", workoutId: "starter-steady-strength" },
    thu: { type: "walk" },
    fri: { type: "workout", workoutId: "starter-golden-hour" },
    sat: { type: "cardio" },
    sun: { type: "rest" }
  };

  function fresh() {
    return {
      workouts: [],
      schedule: JSON.parse(JSON.stringify(SUGGESTED_WEEK)),
      done: [],
      draft: null,
      settings: { muted: false, vibrate: true }
    };
  }

  let data;
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      data = Object.assign(fresh(), raw ? JSON.parse(raw) : {});
    } catch (e) {
      data = fresh(); // storage blocked or corrupted: start clean, don't crash
    }
    return data;
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); }
    catch (e) { CORELY.u && CORELY.u.toast("Couldn't save. Is storage full or blocked?"); }
  }

  // Read the current data (always the live object)
  const get = () => data || load();

  // Change something, then save: store.update(d => { d.settings.muted = true; })
  function update(fn) {
    fn(get());
    save();
  }

  function wipe() {
    try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
    data = fresh();
  }

  CORELY.store = { get, update, wipe, SUGGESTED_WEEK };
})();
