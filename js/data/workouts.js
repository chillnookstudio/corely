/* =========================================================
   workouts.js — the 6 starter workouts
   ---------------------------------------------------------
   Each workout:
   - id:          unique, starts with "starter-"
   - name, level ("easy" | "medium" | "hard"), blurb
   - work / rest: default seconds for every move / rest
   - rounds:      how many times to go through the list
   - items:       the moves in order. { move: "<id from moves.js>" }
                  Add `work: 20` to give one move its own time.
   Moves with `sides: true` (side plank, hip dips) do the
   work time on EACH side.

   Each one starts with easy cardio as a warm-up and mixes
   cardio in between core moves.
   ========================================================= */

window.CORELY = window.CORELY || {};

CORELY.STARTERS = [
  {
    id: "starter-gentle-glow", name: "Gentle glow", level: "easy",
    blurb: "A soft, steady start. Perfect for your first week or a low-energy day.",
    work: 30, rest: 20, rounds: 2,
    items: [
      { move: "jumping-jacks" },
      { move: "dead-bug" },
      { move: "glute-bridge" },
      { move: "bird-dog" },
      { move: "butt-kicks" },
      { move: "heel-taps" }
    ]
  },
  {
    id: "starter-morning-bloom", name: "Morning bloom", level: "easy",
    blurb: "Wake up your core and get your heart going, with no hard moves at all.",
    work: 30, rest: 20, rounds: 2,
    items: [
      { move: "butt-kicks" },
      { move: "crunches" },
      { move: "knee-plank" },
      { move: "jumping-jacks" },
      { move: "glute-bridge" },
      { move: "dead-bug" }
    ]
  },
  {
    id: "starter-steady-strength", name: "Steady strength", level: "medium",
    blurb: "Planks, twists and a little cardio. Your go-to everyday core session.",
    work: 35, rest: 20, rounds: 2,
    items: [
      { move: "high-knees", work: 30 },
      { move: "plank" },
      { move: "bicycle-crunches" },
      { move: "reverse-crunches" },
      { move: "mountain-climbers", work: 30 },
      { move: "side-plank", work: 25 },
      { move: "russian-twists" }
    ]
  },
  {
    id: "starter-golden-hour", name: "Golden hour core", level: "medium",
    blurb: "Balanced and flowing, with skaters to keep your energy up.",
    work: 35, rest: 20, rounds: 2,
    items: [
      { move: "skaters", work: 30 },
      { move: "plank-shoulder-taps" },
      { move: "flutter-kicks", work: 30 },
      { move: "dead-bug" },
      { move: "high-knees", work: 30 },
      { move: "side-plank", work: 25 },
      { move: "russian-twists" }
    ]
  },
  {
    id: "starter-power-grace", name: "Power & grace", level: "hard",
    blurb: "A strong, athletic session. Take extra rest any time you need it.",
    work: 35, rest: 25, rounds: 2,
    items: [
      { move: "jumping-jacks", work: 30 },
      { move: "hollow-hold", work: 20 },
      { move: "v-ups", work: 30 },
      { move: "mountain-climbers", work: 30 },
      { move: "side-plank-hip-dips", work: 25 },
      { move: "leg-raises", work: 30 },
      { move: "squat-jumps", work: 20 },
      { move: "plank-up-downs" }
    ]
  },
  {
    id: "starter-athlete-era", name: "Athlete era", level: "hard",
    blurb: "Your hardest one: burpees, V-ups and up-downs. Short, but it counts.",
    work: 35, rest: 25, rounds: 2,
    items: [
      { move: "high-knees", work: 30 },
      { move: "plank-up-downs" },
      { move: "leg-raises", work: 30 },
      { move: "burpees", work: 20 },
      { move: "side-plank-hip-dips", work: 25 },
      { move: "hollow-hold", work: 20 },
      { move: "skaters", work: 30 },
      { move: "v-ups", work: 30 }
    ]
  }
];
