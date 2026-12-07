/* =========================================================
   sound.js — soft chimes and vibration for play mode
   ---------------------------------------------------------
   Sounds are made live with the Web Audio API (no sound
   files), so they're tiny and work offline.
   Respects the mute setting in store.settings.muted.
   ========================================================= */

window.CORELY = window.CORELY || {};

(function () {
  let ctx = null;

  // Browsers only allow sound after a tap, so play mode calls this on "Start"
  function unlock() {
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
    } catch (e) { ctx = null; }
  }

  // One soft bell-like note
  function note(freq, start, dur, vol) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(vol, start + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    o.connect(g).connect(ctx.destination);
    o.start(start);
    o.stop(start + dur + 0.05);
  }

  const muted = () => CORELY.store.get().settings.muted;

  function play(kind) {
    if (muted()) return;
    if (!ctx) unlock();
    if (!ctx) return;
    const t = ctx.currentTime + 0.01;
    if (kind === "go") {          // start of a move: two rising notes
      note(659.3, t, 0.5, 0.18); note(880, t + 0.13, 0.7, 0.16);
    } else if (kind === "rest") { // start of a rest: one low, soft note
      note(523.3, t, 0.8, 0.14);
    } else if (kind === "tick") { // last 3 seconds
      note(784, t, 0.12, 0.07);
    } else if (kind === "done") { // the end: a little arpeggio
      [523.3, 659.3, 784, 1046.5].forEach((f, i) => note(f, t + i * 0.14, 0.9, 0.13));
    }
  }

  function buzz(pattern) {
    const s = CORELY.store.get().settings;
    if (s.muted || !s.vibrate || !navigator.vibrate) return;
    try { navigator.vibrate(pattern); } catch (e) { /* not supported */ }
  }

  CORELY.sound = { unlock, play, buzz };
})();
