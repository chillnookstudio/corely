/* =========================================================
   illustrations.js — the move drawings + the body chart
   ---------------------------------------------------------
   All art is drawn in code (SVG), made in-house for corely.
   Colors come from CSS classes in css/app.css, so they match
   the theme automatically.

   HOW THE MOVE DRAWINGS WORK
   Each pose is a list of joint positions on a 180 × 130 grid
   (x goes right, y goes down, the floor is at y = 121).
     head, sh (shoulder), hip
     e1/h1 = near elbow/hand   e2/h2 = far elbow/hand
     k1/f1 = near knee/foot    k2/f2 = far knee/foot
   "Far" limbs are drawn lighter, behind the body.
   Options:
     front: true  → seen from the front (arms/legs spread apart)
     allNear: true → draw both sides in the darker color
     arrows: [[from, curve, to], ...] → little motion arrows
   To make a new pose, copy one and nudge the numbers.
   ========================================================= */

window.CORELY = window.CORELY || {};

(function () {
  const P = {
    deadBug: {
      head: [40, 104], sh: [56, 108], hip: [98, 110],
      e1: [42, 92], h1: [26, 80], e2: [57, 88], h2: [58, 68],
      k1: [124, 104], f1: [150, 100], k2: [100, 84], f2: [124, 84],
      arrows: [[[30, 66], [20, 74], [16, 88]], [[152, 88], [160, 94], [160, 104]]]
    },
    birdDog: {
      head: [128, 68], sh: [112, 78], hip: [70, 78],
      e1: [130, 76], h1: [150, 72], e2: [112, 98], h2: [113, 117],
      k1: [46, 76], f1: [20, 74], k2: [70, 116], f2: [42, 117]
    },
    gluteBridge: {
      head: [30, 110], sh: [46, 112], hip: [90, 86],
      e1: [66, 116], h1: [86, 116], e2: [64, 114], h2: [84, 114],
      k1: [116, 74], f1: [122, 116], k2: [112, 76], f2: [116, 116],
      arrows: [[[88, 108], [84, 98], [88, 70]]]
    },
    heelTaps: {
      head: [42, 96], sh: [56, 104], hip: [94, 112],
      e1: [78, 108], h1: [100, 110], e2: [74, 104], h2: [96, 104],
      k1: [116, 86], f1: [130, 116], k2: [112, 88], f2: [124, 116]
    },
    kneePlank: {
      head: [128, 88], sh: [112, 94], hip: [70, 104],
      e1: [112, 116], h1: [134, 116], e2: [108, 116], h2: [128, 116],
      k1: [46, 116], f1: [26, 100], k2: [48, 116], f2: [28, 102]
    },
    crunch: {
      head: [50, 88], sh: [64, 98], hip: [94, 112],
      e1: [58, 80], h1: [48, 82], e2: [60, 84], h2: [50, 86],
      k1: [118, 84], f1: [132, 116], k2: [114, 86], f2: [128, 116],
      arrows: [[[42, 100], [40, 84], [52, 72]]]
    },
    plank: {
      head: [146, 86], sh: [130, 92], hip: [88, 101],
      e1: [130, 116], h1: [152, 116], e2: [126, 116], h2: [146, 116],
      k1: [58, 107], f1: [28, 114], k2: [60, 107], f2: [30, 114]
    },
    sidePlank: {
      allNear: true,
      head: [28, 88], sh: [44, 92], hip: [96, 102],
      e1: [46, 72], h1: [48, 52], e2: [44, 116], h2: [64, 116],
      k1: [126, 108], f1: [154, 114], k2: [126, 104], f2: [154, 110]
    },
    hipDips: {
      allNear: true,
      head: [28, 88], sh: [44, 92], hip: [96, 108],
      e1: [62, 80], h1: [88, 98], e2: [44, 116], h2: [64, 116],
      k1: [126, 112], f1: [154, 114], k2: [126, 109], f2: [154, 110],
      arrows: [[[110, 82], [114, 70], [110, 58]], [[110, 82], [106, 94], [110, 104]]]
    },
    bicycle: {
      head: [46, 92], sh: [60, 100], hip: [96, 112],
      e1: [78, 88], h1: [52, 84], e2: [40, 104], h2: [42, 92],
      k1: [122, 100], f1: [148, 88], k2: [102, 84], f2: [124, 80]
    },
    reverseCrunch: {
      head: [32, 110], sh: [48, 112], hip: [90, 104],
      e1: [68, 116], h1: [88, 116], e2: [66, 114], h2: [86, 114],
      k1: [88, 76], f1: [112, 70], k2: [92, 78], f2: [116, 72],
      arrows: [[[124, 90], [122, 72], [108, 60]]]
    },
    russianTwist: {
      head: [68, 60], sh: [74, 76], hip: [94, 110],
      e1: [88, 92], h1: [108, 88], e2: [84, 88], h2: [104, 86],
      k1: [118, 86], f1: [140, 98], k2: [114, 88], f2: [136, 100],
      arrows: [[[84, 52], [104, 44], [124, 60]]]
    },
    flutterKicks: {
      head: [40, 106], sh: [56, 110], hip: [94, 112],
      e1: [74, 116], h1: [92, 116], e2: [72, 114], h2: [90, 114],
      k1: [122, 102], f1: [150, 90], k2: [122, 108], f2: [150, 106],
      arrows: [[[162, 84], [166, 96], [162, 108]]]
    },
    shoulderTaps: {
      head: [144, 74], sh: [128, 80], hip: [86, 93],
      e1: [129, 98], h1: [130, 116], e2: [142, 96], h2: [128, 84],
      k1: [58, 102], f1: [28, 112], k2: [60, 103], f2: [32, 114]
    },
    hollowHold: {
      head: [54, 98], sh: [68, 104], hip: [100, 112],
      e1: [48, 94], h1: [28, 88], e2: [48, 97], h2: [28, 92],
      k1: [128, 104], f1: [156, 94], k2: [128, 106], f2: [156, 97]
    },
    legRaises: {
      head: [36, 110], sh: [52, 112], hip: [94, 112],
      e1: [72, 116], h1: [92, 116], e2: [70, 114], h2: [90, 114],
      k1: [104, 86], f1: [114, 60], k2: [101, 86], f2: [110, 60],
      arrows: [[[130, 62], [146, 82], [136, 106]]]
    },
    vUps: {
      head: [70, 64], sh: [74, 80], hip: [92, 112],
      e1: [92, 70], h1: [112, 58], e2: [90, 68], h2: [110, 56],
      k1: [114, 92], f1: [134, 70], k2: [112, 90], f2: [132, 68]
    },
    upDowns: {
      head: [144, 78], sh: [128, 84], hip: [86, 96],
      e1: [129, 100], h1: [130, 116], e2: [124, 116], h2: [146, 116],
      k1: [58, 104], f1: [28, 112], k2: [60, 104], f2: [30, 114],
      arrows: [[[160, 112], [164, 98], [160, 84]]]
    },
    jumpingJacks: {
      front: true, allNear: true,
      head: [90, 22], sh: [90, 38], hip: [90, 74],
      e1: [108, 28], h1: [118, 10], e2: [72, 28], h2: [62, 10],
      k1: [100, 96], f1: [110, 116], k2: [80, 96], f2: [70, 116]
    },
    buttKicks: {
      head: [100, 22], sh: [98, 38], hip: [96, 74],
      e1: [106, 54], h1: [118, 46], e2: [86, 52], h2: [80, 64],
      k1: [100, 96], f1: [100, 116], k2: [92, 96], f2: [72, 86]
    },
    highKnees: {
      head: [100, 22], sh: [98, 38], hip: [96, 74],
      e1: [86, 54], h1: [92, 66], e2: [110, 52], h2: [118, 42],
      k1: [122, 72], f1: [120, 96], k2: [98, 96], f2: [98, 116]
    },
    mountainClimbers: {
      head: [148, 74], sh: [132, 80], hip: [90, 92],
      e1: [133, 98], h1: [134, 116], e2: [131, 98], h2: [132, 116],
      k1: [112, 104], f1: [92, 114], k2: [60, 102], f2: [32, 114],
      arrows: [[[70, 82], [86, 76], [104, 86]]]
    },
    skaters: {
      head: [124, 38], sh: [114, 50], hip: [96, 78],
      e1: [124, 64], h1: [132, 80], e2: [100, 52], h2: [82, 44],
      k1: [110, 98], f1: [102, 116], k2: [80, 98], f2: [62, 112],
      arrows: [[[40, 70], [60, 58], [80, 66]]]
    },
    squatJumps: {
      front: true, allNear: true,
      head: [90, 18], sh: [90, 32], hip: [90, 66],
      e1: [106, 22], h1: [116, 6], e2: [74, 22], h2: [64, 6],
      k1: [100, 86], f1: [96, 104], k2: [80, 86], f2: [84, 104],
      arrows: [[[132, 104], [136, 86], [132, 66]], [[48, 104], [44, 86], [48, 66]]]
    },
    burpee: {
      head: [122, 62], sh: [108, 70], hip: [86, 86],
      e1: [116, 92], h1: [120, 116], e2: [112, 92], h2: [116, 116],
      k1: [106, 90], f1: [96, 116], k2: [104, 92], f2: [92, 116],
      arrows: [[[76, 108], [60, 100], [36, 108]]]
    }
  };

  /* ---------- little helpers ---------- */
  const line = (a, b, cls) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" class="${cls}"/>`;
  const limb = (a, b, c, cls) => `<polyline points="${a.join(",")} ${b.join(",")} ${c.join(",")}" class="${cls}"/>`;
  const add = (a, dx, dy) => [a[0] + dx, a[1] + dy];

  // A small curved arrow with an arrowhead pointing along the curve
  function arrow(from, ctrl, to) {
    const ang = Math.atan2(to[1] - ctrl[1], to[0] - ctrl[0]);
    const s = 6;
    const l = [to[0] - s * Math.cos(ang - 0.5), to[1] - s * Math.sin(ang - 0.5)];
    const r = [to[0] - s * Math.cos(ang + 0.5), to[1] - s * Math.sin(ang + 0.5)];
    return `<path d="M${from} Q${ctrl} ${to}" class="fig-arrow"/>` +
           `<path d="M${l} L${to} L${r}" class="fig-arrow"/>`;
  }

  /**
   * Build the SVG for a pose.
   * @param {string} poseName  key in P above
   * @param {string} tone      "core" or "cardio" (changes the soft background)
   */
  function figure(poseName, tone) {
    const p = P[poseName];
    if (!p) return "";
    const farCls = p.allNear ? "fig-limb" : "fig-limb far";
    // In front view, arms/legs start a little out from the middle
    const shN = p.front ? add(p.sh, 7, 0) : p.sh, shF = p.front ? add(p.sh, -7, 0) : p.sh;
    const hpN = p.front ? add(p.hip, 5, 0) : p.hip, hpF = p.front ? add(p.hip, -5, 0) : p.hip;
    // Hair bun sits just past the head, along the line of the spine
    const dx = p.head[0] - p.sh[0], dy = p.head[1] - p.sh[1], d = Math.hypot(dx, dy) || 1;
    const bun = [p.head[0] + (dx / d) * 9 - (dy / d) * 3, p.head[1] + (dy / d) * 9 + (dx / d) * 3];

    return `<svg viewBox="0 0 180 130" class="fig ${tone === "cardio" ? "tone-cardio" : "tone-core"}" aria-hidden="true" focusable="false">
      <circle cx="90" cy="68" r="58" class="fig-bg"/>
      <line x1="14" y1="122" x2="166" y2="122" class="fig-floor"/>
      ${limb(shF, p.e2, p.h2, farCls)}
      ${limb(hpF, p.k2, p.f2, farCls)}
      ${line(p.sh, p.hip, "fig-torso")}
      ${limb(hpN, p.k1, p.f1, "fig-limb")}
      ${limb(shN, p.e1, p.h1, "fig-limb")}
      <circle cx="${bun[0].toFixed(1)}" cy="${bun[1].toFixed(1)}" r="5" class="fig-head"/>
      <circle cx="${p.head[0]}" cy="${p.head[1]}" r="9.5" class="fig-head"/>
      ${(p.arrows || []).map(a => arrow(a[0], a[1], a[2])).join("")}
    </svg>`;
  }

  /* =========================================================
     BODY CHART — front and back
     Each muscle region has data-m="<key from MUSCLES>".
     Regions worked get class "primary" (deep rose) or
     "secondary" (light rose).
     ========================================================= */
  // Grey-pink base silhouette, shared by front and back
  const SILHOUETTE = `
    <circle cx="60" cy="20" r="12" class="bc-base"/>
    <rect x="54" y="29" width="12" height="12" rx="4" class="bc-base"/>
    <path d="M32 44 Q60 36 88 44 L85 82 Q80 102 83 118 L87 136 Q60 145 33 136 L37 118 Q40 102 35 82 Z" class="bc-base"/>
    <polyline points="31,48 23,96 19,138" class="bc-limb arm"/>
    <polyline points="89,48 97,96 101,138" class="bc-limb arm"/>
    <polyline points="47,136 46,190 46,236" class="bc-limb leg"/>
    <polyline points="73,136 74,190 74,236" class="bc-limb leg"/>`;

  const FRONT = `
    <ellipse data-m="shoulders" cx="32" cy="47" rx="8" ry="7"/>
    <ellipse data-m="shoulders" cx="88" cy="47" rx="8" ry="7"/>
    <ellipse data-m="chest" cx="48" cy="56" rx="11" ry="7"/>
    <ellipse data-m="chest" cx="72" cy="56" rx="11" ry="7"/>
    <ellipse data-m="arms" cx="26" cy="72" rx="5" ry="12" transform="rotate(10 26 72)"/>
    <ellipse data-m="arms" cx="94" cy="72" rx="5" ry="12" transform="rotate(-10 94 72)"/>
    <rect data-m="abs" x="51" y="67" width="18" height="40" rx="7"/>
    <ellipse data-m="obliques" cx="42" cy="92" rx="5.5" ry="15"/>
    <ellipse data-m="obliques" cx="78" cy="92" rx="5.5" ry="15"/>
    <ellipse data-m="deepcore" cx="60" cy="119" rx="16" ry="6.5"/>
    <ellipse data-m="hipflexors" cx="46" cy="133" rx="8" ry="4.5" transform="rotate(30 46 133)"/>
    <ellipse data-m="hipflexors" cx="74" cy="133" rx="8" ry="4.5" transform="rotate(-30 74 133)"/>
    <ellipse data-m="quads" cx="47" cy="164" rx="8.5" ry="21"/>
    <ellipse data-m="quads" cx="73" cy="164" rx="8.5" ry="21"/>
    <path data-m="heart" d="M68 51 c-2.5-4 -8-2 -6 2.5 l6 6 l6 -6 c2-4.5 -3.5-6.5 -6-2.5z"/>`;

  const BACK = `
    <ellipse data-m="shoulders" cx="32" cy="47" rx="8" ry="7"/>
    <ellipse data-m="shoulders" cx="88" cy="47" rx="8" ry="7"/>
    <path data-m="upperback" d="M44 46 Q60 41 76 46 L74 82 Q60 88 46 82 Z"/>
    <ellipse data-m="arms" cx="26" cy="72" rx="5" ry="12" transform="rotate(10 26 72)"/>
    <ellipse data-m="arms" cx="94" cy="72" rx="5" ry="12" transform="rotate(-10 94 72)"/>
    <rect data-m="lowerback" x="49" y="90" width="9" height="26" rx="4.5"/>
    <rect data-m="lowerback" x="62" y="90" width="9" height="26" rx="4.5"/>
    <ellipse data-m="obliques" cx="41" cy="100" rx="4.5" ry="12"/>
    <ellipse data-m="obliques" cx="79" cy="100" rx="4.5" ry="12"/>
    <ellipse data-m="glutes" cx="49" cy="129" rx="11" ry="10"/>
    <ellipse data-m="glutes" cx="71" cy="129" rx="11" ry="10"/>
    <ellipse data-m="hamstrings" cx="47" cy="168" rx="8.5" ry="19"/>
    <ellipse data-m="hamstrings" cx="73" cy="168" rx="8.5" ry="19"/>
    <ellipse data-m="calves" cx="46" cy="208" rx="7" ry="14"/>
    <ellipse data-m="calves" cx="74" cy="208" rx="7" ry="14"/>`;

  // Turn every region into a styled shape, highlighting the worked ones
  function regions(markup, primary, secondary) {
    return markup.replace(/<(ellipse|rect|path) data-m="(\w+)"/g, (all, tag, m) => {
      const state = primary.includes(m) ? " primary" : secondary.includes(m) ? " secondary" : "";
      return `<${tag} data-m="${m}" class="bc-region${state}"`;
    });
  }

  /**
   * Front + back body chart for a move's muscles.
   * @param {{primary:string[], secondary:string[]}} muscles
   */
  function bodyChart(muscles) {
    const pri = muscles.primary || [], sec = muscles.secondary || [];
    const names = list => list.map(k => (CORELY.MUSCLES[k] || { label: k }).label.toLowerCase()).join(", ");
    const label = `Body chart. Mainly works: ${names(pri)}.` + (sec.length ? ` Also helps: ${names(sec)}.` : "");
    return `<div class="bodychart" role="img" aria-label="${label}">
      <figure><svg viewBox="0 0 120 246" aria-hidden="true" focusable="false">${SILHOUETTE}${regions(FRONT, pri, sec)}</svg><figcaption>front</figcaption></figure>
      <figure><svg viewBox="0 0 120 246" aria-hidden="true" focusable="false">${SILHOUETTE}${regions(BACK, pri, sec)}</svg><figcaption>back</figcaption></figure>
    </div>`;
  }

  CORELY.POSES = P;
  CORELY.art = { figure, bodyChart };
})();
