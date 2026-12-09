/* =========================================================
   pages/about.js — About, install help, settings, Privacy,
   and the little studio footer used on other pages.
   Routes: #/about   and   #/privacy
   ========================================================= */

window.CORELY = window.CORELY || {};
CORELY.pages = CORELY.pages || {};

(function () {
  const U = CORELY.u;
  const { icon, $, toast } = U;
  const store = CORELY.store;
  const STUDIO = "https://chillnookstudio.github.io/";

  // Small footer with the studio credit (shown at the bottom of pages)
  function footer() {
    return `<footer class="site-foot">
      <p class="studio-credit">a <a href="${STUDIO}">Chill Nook Studio</a> project</p>
      <p class="small"><a href="#/about">About</a> · <a href="#/privacy">Privacy</a> · <a href="#/learn">Learn</a></p>
      <p class="small muted">Free · no accounts · no ads · saved only on your device</p>
      <p class="small muted">© 2026 Olivia · <a href="${STUDIO}">Chill Nook Studio</a>. All rights reserved.</p>
    </footer>`;
  }

  function about(view) {
    const s = store.get().settings;
    view.innerHTML = `<section class="page fade-in">
      <header class="page-head">
        <p class="eyebrow">about</p>
        <h1>corely</h1>
        <p class="lead serif-italic">Core workouts, made gentle, for building strength, energy and consistency.</p>
      </header>

      <div class="card">
        <p>corely is a small, calm workout app for anyone who wants a strong, athletic core. It was made with teen girls in mind, and everyone is welcome. Build your own workouts, follow a weekly plan, and train with a full-screen timer that keeps your phone awake.</p>
        <p>It's about what your body can <em>do</em>. There's no calorie counting, no weight tracking and no before-and-after photos here.</p>
        <ul class="promises">
          <li>${icon("check")} Free, always</li>
          <li>${icon("check")} No sign-ups or accounts</li>
          <li>${icon("check")} No ads</li>
          <li>${icon("check")} Everything saved only on your device</li>
          <li>${icon("check")} Works offline once it has loaded</li>
        </ul>
      </div>

      <section class="card" aria-labelledby="h-install">
        <h2 id="h-install">Install it like an app</h2>
        <div data-install="compact">${CORELY.install.card(true)}</div>
        <ul class="tips">
          <li><strong>iPhone / iPad (Safari):</strong> tap Share → <em>Add to Home Screen</em>.</li>
          <li><strong>Android (Chrome):</strong> tap ⋮ → <em>Add to home screen</em> → <em>Install</em> (not “Create shortcut”). On some phones the menu says <em>Install app</em> instead.</li>
          <li><strong>Computer (Chrome or Edge):</strong> click the install icon at the right of the address bar.</li>
        </ul>
      </section>

      <section class="card" aria-labelledby="h-settings">
        <h2 id="h-settings">Settings</h2>
        <label class="switch-row"><span>Sounds in workouts</span>
          <input type="checkbox" id="set-sound" ${s.muted ? "" : "checked"}></label>
        <label class="switch-row"><span>Vibrate when moves change <small class="muted">(phones that support it)</small></span>
          <input type="checkbox" id="set-vibrate" ${s.vibrate ? "checked" : ""}></label>
        <hr>
        <h3>Your data</h3>
        <p class="small muted">Your workouts, plan and history live only in this browser. Clearing your browser data, or using a different device, starts fresh.</p>
        <button type="button" class="btn ghost danger" id="wipe">${icon("trash")} Erase all my corely data</button>
      </section>

      <p class="disclaimer">${icon("heart")} corely shares general fitness information, not medical advice. If you have an injury, a health condition, or anything feels wrong, check with a doctor or a trusted adult first.</p>
      ${footer()}
    </section>`;

    $("#set-sound", view).addEventListener("change", e => store.update(d => { d.settings.muted = !e.target.checked; }));
    $("#set-vibrate", view).addEventListener("change", e => store.update(d => { d.settings.vibrate = e.target.checked; }));
    $("#wipe", view).addEventListener("click", () => {
      if (!confirm("Erase all your saved workouts, plan and history on this device? This can't be undone.")) return;
      store.wipe();
      toast("All corely data erased");
      location.hash = "#/";
    });
  }

  function privacy(view) {
    view.innerHTML = `<section class="page fade-in">
      <header class="page-head">
        <p class="eyebrow">privacy</p>
        <h1>Privacy</h1>
        <p class="lead serif-italic">Short version: your workouts stay on your device.</p>
      </header>
      <div class="card prose">
        <h2>What corely saves</h2>
        <p>Your saved workouts, weekly plan, finished-workout dates and settings are saved in your browser's local storage, <strong>on this device only</strong>. There are no accounts, and corely has no server to send them to. You can erase them any time on the <a href="#/about">About</a> page.</p>
        <h2>Anonymous visit counts</h2>
        <p>Like every Chill Nook Studio project, corely uses <a href="https://www.goatcounter.com/" target="_blank" rel="noopener">GoatCounter</a> to count visits. It records which corely page was opened (for example “moves” or “plan”), plus rough details like browser type, screen size and country. It uses no cookies and doesn't track you across sites. It never sees your workout names, your plan or anything you type.</p>
        <h2>Fonts & files</h2>
        <p>Fonts and all other files are stored with corely itself, so nothing loads from other companies. The app is hosted on GitHub Pages, and GitHub may keep standard server logs (such as IP addresses) for security.</p>
        <h2>Links out</h2>
        <p>Favorite videos and study links open other websites (like YouTube or PubMed), which have their own privacy policies.</p>
      </div>
      ${footer()}
    </section>`;
  }

  CORELY.pages.about = { about, privacy, footer };
})();
