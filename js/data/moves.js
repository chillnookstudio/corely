/* =========================================================
   moves.js — every move in the library
   ---------------------------------------------------------
   TO ADD A MOVE: copy one { ... } block, paste it at the end
   of the list, and change the values. Rules:
   - id:        short, lowercase, no spaces, must be unique
   - category:  "core" or "cardio"
   - level:     "easy", "medium" or "hard"
   - time:      recommended seconds { min, max }; the builder
                uses `def` as the starting value
   - sides:     true if it's done once per side (play mode
                splits the time into left side + right side)
   - muscles:   primary = worked most, secondary = helping.
                Allowed names are listed in MUSCLES below.
   - pose:      which drawing to use, from js/illustrations.js.
                A new move can reuse any existing pose.

   About the times: they're common starting ranges for at-home
   core and interval training (holds around 20–45 s, moving
   exercises around 30–45 s). Good form matters more than
   lasting longer, so stop a set early if your form slips.
   ========================================================= */

window.CORELY = window.CORELY || {};

/* Body-chart regions. The key is used in moves below;
   `label` is what people see. */
CORELY.MUSCLES = {
  abs:        { label: "Abs (front of core)" },
  obliques:   { label: "Obliques (sides of core)" },
  deepcore:   { label: "Deep core (lower belly)" },
  lowerback:  { label: "Lower back" },
  hipflexors: { label: "Hip flexors" },
  glutes:     { label: "Glutes" },
  shoulders:  { label: "Shoulders" },
  chest:      { label: "Chest" },
  arms:       { label: "Arms" },
  upperback:  { label: "Upper back" },
  quads:      { label: "Quads (front of thighs)" },
  hamstrings: { label: "Hamstrings (back of thighs)" },
  calves:     { label: "Calves" },
  heart:      { label: "Heart & lungs (cardio)" }
};

CORELY.MOVES = [
  /* ---------------- CORE · EASY ---------------- */
  {
    id: "dead-bug", name: "Dead bug", category: "core", level: "easy",
    time: { min: 30, max: 45, def: 30 }, sides: false, pose: "deadBug",
    howTo: [
      "Lie on your back with arms reaching to the ceiling and knees bent over your hips.",
      "Slowly lower your right arm overhead and your left leg toward the floor.",
      "Come back to the middle, then switch sides. Keep it slow."
    ],
    tips: [
      "Gently press your lower back into the floor the whole time.",
      "Breathe out as you reach. Only go as low as you can without your back arching."
    ],
    muscles: { primary: ["abs", "deepcore"], secondary: ["hipflexors"] }
  },
  {
    id: "bird-dog", name: "Bird dog", category: "core", level: "easy",
    time: { min: 30, max: 45, def: 30 }, sides: false, pose: "birdDog",
    howTo: [
      "Start on hands and knees, hands under shoulders, knees under hips.",
      "Reach your right arm forward and your left leg back until both are level with your body.",
      "Pause for a breath, return, and switch sides."
    ],
    tips: [
      "Imagine a cup of tea balanced on your lower back. Don't spill it.",
      "Reach long rather than high."
    ],
    muscles: { primary: ["deepcore", "lowerback"], secondary: ["glutes", "shoulders"] }
  },
  {
    id: "glute-bridge", name: "Glute bridge", category: "core", level: "easy",
    time: { min: 30, max: 45, def: 40 }, sides: false, pose: "gluteBridge",
    howTo: [
      "Lie on your back with knees bent and feet flat, hip-width apart.",
      "Press through your heels and lift your hips until your body makes a straight line from shoulders to knees.",
      "Squeeze at the top, then lower slowly."
    ],
    tips: [
      "Push through your heels, not your toes.",
      "Ribs stay down. Lift with your glutes, not by arching your back."
    ],
    muscles: { primary: ["glutes"], secondary: ["hamstrings", "lowerback", "deepcore"] }
  },
  {
    id: "heel-taps", name: "Heel taps", category: "core", level: "easy",
    time: { min: 30, max: 45, def: 30 }, sides: false, pose: "heelTaps",
    howTo: [
      "Lie on your back with knees bent and feet flat, a little wider than hips.",
      "Lift your head and shoulders slightly off the floor.",
      "Reach side to side to tap each heel with your hand."
    ],
    tips: [
      "Keep your chin tucked, as if holding a peach under it.",
      "Move from your sides, not by swinging your arms."
    ],
    muscles: { primary: ["obliques"], secondary: ["abs"] }
  },
  {
    id: "knee-plank", name: "Forearm plank (knees down)", category: "core", level: "easy",
    time: { min: 20, max: 40, def: 30 }, sides: false, pose: "kneePlank",
    howTo: [
      "Rest on your forearms with elbows under your shoulders.",
      "Lower your knees to the floor and walk them back until your body is a straight line from head to knees.",
      "Hold and breathe steadily."
    ],
    tips: [
      "A great way to build up to a full plank.",
      "Gently pull your belly button toward your spine and don't let your hips sag."
    ],
    muscles: { primary: ["abs", "deepcore"], secondary: ["shoulders", "glutes"] }
  },
  {
    id: "crunches", name: "Crunches", category: "core", level: "easy",
    time: { min: 30, max: 45, def: 30 }, sides: false, pose: "crunch",
    howTo: [
      "Lie on your back with knees bent and fingertips lightly behind your ears.",
      "Breathe out and curl your shoulders off the floor.",
      "Lower slowly with control."
    ],
    tips: [
      "Don't pull on your neck. Your hands are just a pillow.",
      "A small, slow curl works better than a big, fast one."
    ],
    muscles: { primary: ["abs"], secondary: ["obliques"] }
  },

  /* ---------------- CORE · MEDIUM ---------------- */
  {
    id: "plank", name: "Forearm plank", category: "core", level: "medium",
    time: { min: 20, max: 45, def: 30 }, sides: false, pose: "plank",
    howTo: [
      "Rest on your forearms with elbows under your shoulders.",
      "Step your feet back so your body is one straight line from head to heels.",
      "Hold and breathe steadily."
    ],
    tips: [
      "Squeeze your glutes and thighs. It makes the hold steadier.",
      "Rather do 20 strong seconds than 60 saggy ones."
    ],
    muscles: { primary: ["abs", "deepcore"], secondary: ["shoulders", "glutes", "quads"] }
  },
  {
    id: "side-plank", name: "Side plank", category: "core", level: "medium",
    time: { min: 20, max: 40, def: 30 }, sides: true, pose: "sidePlank",
    howTo: [
      "Lie on your side with your elbow under your shoulder and legs stacked.",
      "Lift your hips so your body makes a straight line.",
      "Hold, then switch sides."
    ],
    tips: [
      "Easier: bend your bottom knee and rest it on the floor.",
      "Push the floor away with your forearm so your shoulder doesn't sink."
    ],
    muscles: { primary: ["obliques"], secondary: ["deepcore", "shoulders", "glutes"] }
  },
  {
    id: "bicycle-crunches", name: "Bicycle crunches", category: "core", level: "medium",
    time: { min: 30, max: 45, def: 30 }, sides: false, pose: "bicycle",
    howTo: [
      "Lie on your back with hands lightly behind your head and legs lifted.",
      "Bring one knee in as you turn the opposite shoulder toward it, and stretch the other leg out.",
      "Switch sides in a smooth pedaling motion."
    ],
    tips: [
      "Slow it down. The twist matters more than the speed.",
      "Turn from your ribs. Your elbow just follows."
    ],
    muscles: { primary: ["obliques", "abs"], secondary: ["hipflexors"] }
  },
  {
    id: "reverse-crunches", name: "Reverse crunches", category: "core", level: "medium",
    time: { min: 30, max: 45, def: 30 }, sides: false, pose: "reverseCrunch",
    howTo: [
      "Lie on your back with arms by your sides and knees bent above your hips.",
      "Curl your hips off the floor, bringing your knees toward your chest.",
      "Lower your hips slowly."
    ],
    tips: [
      "Lift with your lower belly, not by swinging your legs.",
      "Keep the movement small and controlled."
    ],
    muscles: { primary: ["abs", "deepcore"], secondary: ["hipflexors"] }
  },
  {
    id: "russian-twists", name: "Russian twists", category: "core", level: "medium",
    time: { min: 30, max: 45, def: 30 }, sides: false, pose: "russianTwist",
    howTo: [
      "Sit with knees bent and lean back slightly with a long spine.",
      "Hold your hands together in front of your chest.",
      "Turn your upper body side to side."
    ],
    tips: [
      "Easier: keep your heels on the floor. Harder: lift your feet.",
      "Turn your chest, not just your arms."
    ],
    muscles: { primary: ["obliques"], secondary: ["abs", "hipflexors"] }
  },
  {
    id: "flutter-kicks", name: "Flutter kicks", category: "core", level: "medium",
    time: { min: 20, max: 40, def: 30 }, sides: false, pose: "flutterKicks",
    howTo: [
      "Lie on your back with hands under your hips and legs straight.",
      "Lift your legs a little off the floor.",
      "Kick them up and down in small, quick flutters."
    ],
    tips: [
      "If your lower back lifts, raise your legs higher.",
      "Keep the kicks small and steady."
    ],
    muscles: { primary: ["abs", "hipflexors"], secondary: ["deepcore", "quads"] }
  },
  {
    id: "plank-shoulder-taps", name: "Plank shoulder taps", category: "core", level: "medium",
    time: { min: 30, max: 45, def: 30 }, sides: false, pose: "shoulderTaps",
    howTo: [
      "Start in a high plank with hands under shoulders and feet a little wide.",
      "Lift one hand to tap the opposite shoulder, then put it back down.",
      "Switch hands, keeping your hips as still as you can."
    ],
    tips: [
      "Wider feet make it easier to stay steady.",
      "Go slowly. The challenge is not rocking side to side."
    ],
    muscles: { primary: ["deepcore", "abs"], secondary: ["shoulders", "obliques", "arms"] }
  },

  /* ---------------- CORE · HARD ---------------- */
  {
    id: "hollow-hold", name: "Hollow hold", category: "core", level: "hard",
    time: { min: 20, max: 30, def: 20 }, sides: false, pose: "hollowHold",
    howTo: [
      "Lie on your back and press your lower back into the floor.",
      "Lift your shoulders, arms, and legs a little off the floor so your body forms a gentle banana shape.",
      "Hold and breathe."
    ],
    tips: [
      "Easier: bend your knees or keep your arms by your sides.",
      "The moment your lower back lifts, bring your legs higher."
    ],
    muscles: { primary: ["abs", "deepcore"], secondary: ["hipflexors", "quads"] }
  },
  {
    id: "leg-raises", name: "Leg raises", category: "core", level: "hard",
    time: { min: 30, max: 40, def: 30 }, sides: false, pose: "legRaises",
    howTo: [
      "Lie on your back with legs straight and hands under your hips or by your sides.",
      "Raise your legs until they point to the ceiling.",
      "Lower them slowly, stopping before your back arches."
    ],
    tips: [
      "Lowering slowly is where the work happens.",
      "Easier: a slight bend in the knees."
    ],
    muscles: { primary: ["abs", "hipflexors"], secondary: ["deepcore"] }
  },
  {
    id: "v-ups", name: "V-ups", category: "core", level: "hard",
    time: { min: 20, max: 40, def: 30 }, sides: false, pose: "vUps",
    howTo: [
      "Lie flat with arms reaching overhead.",
      "In one motion, lift your arms and legs to meet over your hips in a V.",
      "Lower back down with control."
    ],
    tips: [
      "Easier: \"tuck-ups\" with bent knees.",
      "Quality over quantity. Rest whenever your form slips."
    ],
    muscles: { primary: ["abs", "hipflexors"], secondary: ["deepcore", "quads"] }
  },
  {
    id: "side-plank-hip-dips", name: "Side plank hip dips", category: "core", level: "hard",
    time: { min: 20, max: 40, def: 30 }, sides: true, pose: "hipDips",
    howTo: [
      "Start in a side plank on your forearm.",
      "Lower your hip toward the floor, then lift it back up a little past straight.",
      "Keep dipping, then switch sides."
    ],
    tips: [
      "Slow and controlled beats fast and bouncy.",
      "Easier: do them with your bottom knee down."
    ],
    muscles: { primary: ["obliques"], secondary: ["deepcore", "shoulders", "glutes"] }
  },
  {
    id: "plank-up-downs", name: "Plank up-downs", category: "core", level: "hard",
    time: { min: 30, max: 45, def: 30 }, sides: false, pose: "upDowns",
    howTo: [
      "Start in a forearm plank.",
      "Press up onto one hand, then the other, into a high plank.",
      "Lower back down one forearm at a time. Switch which arm leads."
    ],
    tips: [
      "Wider feet help stop your hips from swaying.",
      "Keep your core tight so your body moves as one piece."
    ],
    muscles: { primary: ["abs", "deepcore", "shoulders"], secondary: ["arms", "chest", "obliques"] }
  },

  /* ---------------- CARDIO ---------------- */
  {
    id: "jumping-jacks", name: "Jumping jacks", category: "cardio", level: "easy",
    time: { min: 30, max: 45, def: 30 }, sides: false, pose: "jumpingJacks",
    howTo: [
      "Stand tall with arms by your sides.",
      "Jump your feet out as your arms sweep overhead.",
      "Jump back to the start and repeat."
    ],
    tips: [
      "No-jump version: step one foot out at a time.",
      "Land softly on the balls of your feet."
    ],
    muscles: { primary: ["heart", "calves"], secondary: ["shoulders", "glutes"] }
  },
  {
    id: "butt-kicks", name: "Butt kicks", category: "cardio", level: "easy",
    time: { min: 30, max: 45, def: 30 }, sides: false, pose: "buttKicks",
    howTo: [
      "Jog in place.",
      "Bring each heel up toward your glutes.",
      "Swing your arms naturally."
    ],
    tips: [
      "Stay light on your feet.",
      "Keep your knees pointing down at the floor."
    ],
    muscles: { primary: ["heart", "hamstrings"], secondary: ["calves"] }
  },
  {
    id: "high-knees", name: "High knees", category: "cardio", level: "medium",
    time: { min: 20, max: 40, def: 30 }, sides: false, pose: "highKnees",
    howTo: [
      "Stand tall and run in place.",
      "Drive each knee up toward hip height.",
      "Pump your arms to keep the rhythm."
    ],
    tips: [
      "Lower-impact version: march with high knees instead of running.",
      "Stand tall. Don't lean back."
    ],
    muscles: { primary: ["heart", "hipflexors"], secondary: ["quads", "calves", "abs"] }
  },
  {
    id: "mountain-climbers", name: "Mountain climbers", category: "cardio", level: "medium",
    time: { min: 20, max: 40, def: 30 }, sides: false, pose: "mountainClimbers",
    howTo: [
      "Start in a high plank with hands under shoulders.",
      "Drive one knee toward your chest, then switch legs quickly.",
      "Keep your hips level, like a run on the floor."
    ],
    tips: [
      "Slower version: step each knee in, one at a time.",
      "Keep your shoulders over your wrists."
    ],
    muscles: { primary: ["heart", "abs"], secondary: ["shoulders", "hipflexors", "quads"] }
  },
  {
    id: "skaters", name: "Skaters", category: "cardio", level: "medium",
    time: { min: 30, max: 45, def: 30 }, sides: false, pose: "skaters",
    howTo: [
      "Leap sideways onto your right foot, sweeping your left foot behind.",
      "Swing your arms like a speed skater.",
      "Leap back to the left side and keep going."
    ],
    tips: [
      "No-jump version: step side to side instead.",
      "Land softly with a slight bend in your knee."
    ],
    muscles: { primary: ["heart", "glutes"], secondary: ["quads", "obliques", "calves"] }
  },
  {
    id: "squat-jumps", name: "Squat jumps", category: "cardio", level: "hard",
    time: { min: 20, max: 30, def: 20 }, sides: false, pose: "squatJumps",
    howTo: [
      "Stand with feet shoulder-width apart.",
      "Squat down, then jump straight up, reaching your arms high.",
      "Land softly, sinking straight back into the squat."
    ],
    tips: [
      "Softer version: rise onto your toes instead of jumping.",
      "Land quietly, like a cat. Knees follow your toes."
    ],
    muscles: { primary: ["heart", "quads", "glutes"], secondary: ["calves", "hamstrings"] }
  },
  {
    id: "burpees", name: "Burpees", category: "cardio", level: "hard",
    time: { min: 20, max: 30, def: 20 }, sides: false, pose: "burpee",
    howTo: [
      "From standing, squat and place your hands on the floor.",
      "Step or jump your feet back into a high plank.",
      "Bring your feet back in, stand, and add a small jump if you like."
    ],
    tips: [
      "Easier: step back and forward instead of jumping. No push-up needed.",
      "Find a steady pace you can keep going."
    ],
    muscles: { primary: ["heart", "quads", "abs"], secondary: ["shoulders", "chest", "glutes"] }
  }
];
