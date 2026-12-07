/* =========================================================
   app.js — starts corely: page router, tab bar, offline mode
   ---------------------------------------------------------
   corely is one HTML page. The part after "#" in the address
   decides which page is drawn:
     #/            home              #/workouts      workouts
     #/moves       move library      #/workouts/<id> one workout
     #/moves/<id>  one move          #/play/<id>     play mode
     #/build       builder           #/plan          weekly plan
     #/build/<id>  edit a workout    #/learn, #/videos, #/about, #/privacy
   TO ADD A PAGE: add a line to ROUTES below.
   ========================================================= */

(function () {
  const U = CORELY.u;
  const P = CORELY.pages;
  const view = U.$("#view");

  // name → [function that draws it, which tab is highlighted, page title]
  const ROUTES = {
    "":        [v => P.home.render(v), "home", ""],
    moves:     [(v, id) => (id ? P.moves.detail(v, id) : P.moves.list(v)), "moves", "Moves"],
    build:     [(v, id) => P.builder.render(v, id), "build", "Build"],
    workouts:  [(v, id) => (id ? P.workouts.detail(v, id) : P.workouts.list(v)), "workouts", "Workouts"],
    plan:      [v => P.plan.render(v), "plan", "Weekly plan"],
    learn:     [v => P.learn.render(v), "", "Learn"],
    videos:    [v => P.videos.render(v), "", "Favorite videos"],
    about:     [v => P.about.about(v), "", "About"],
    privacy:   [v => P.about.privacy(v), "", "Privacy"]
  };

  function route() {
    const parts = (location.hash || "").replace(/^#\/?/, "").split("/");
    const name = parts[0] || "";
    const id = parts[1] ? decodeURIComponent(parts[1]) : "";

    // Play mode sits on top of everything
    if (name === "play") { CORELY.play.open(id); return; }
    if (CORELY.play.isOpen()) CORELY.play.close();

    const r = ROUTES[name];
    if (!r) { location.hash = "#/"; return; }
    r[0](view, id);
    document.title = r[2] ? `${r[2]} · corely` : "corely · core workouts, made gentle";

    // Highlight the current tab
    U.$$(".tabbar a").forEach(a => {
      if (a.dataset.tab === r[1]) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
    // Move keyboard / screen-reader focus to the new page (not on first load)
    if (route.ran) view.focus({ preventScroll: true });
    route.ran = true;
  }

  // Draw the tab bar icons
  U.$$(".tabbar [data-icon]").forEach(s => { s.innerHTML = U.icon(s.dataset.icon); });

  window.addEventListener("hashchange", route);
  route();

  /* ---------- offline mode (service worker) ---------- */
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").then(reg => {
        // Other apps on the same website can clear corely's saved copy.
        // Ask the worker to check its copy is complete, and refill it if not.
        const ask = () => reg.active && reg.active.postMessage("check-cache");
        if (reg.active) ask(); else navigator.serviceWorker.ready.then(ask);
      }).catch(() => { /* offline mode just won't be available */ });
    });
  }
})();
