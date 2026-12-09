/* =========================================================
   install.js — the gentle "Install corely" button / tip
   ---------------------------------------------------------
   - Android / Chrome / Edge: the browser fires
     "beforeinstallprompt"; we keep it and show our button.
   - iPhone / iPad (Safari): there's no install button API,
     so we show the "Share → Add to Home Screen" tip instead.
   - Already installed (opened as an app): show nothing.
   ========================================================= */

window.CORELY = window.CORELY || {};

(function () {
  let deferred = null;

  const installed = () =>
    window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const isAndroid = () => /android/i.test(navigator.userAgent);
  const isIOS = () =>
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); // iPadOS says "Mac"

  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferred = e;
    refresh();
  });
  window.addEventListener("appinstalled", () => {
    deferred = null;
    CORELY.u.toast("corely is on your home screen now ✨");
    refresh();
  });

  // The HTML for the install card. Pages put it in a <div data-install>.
  function card(compact) {
    if (installed()) return "";
    const how = deferred
      ? `<button class="btn" type="button" data-action="install">${CORELY.u.icon("download")} Install corely</button>`
      : isIOS()
        ? `<p class="small muted">On iPhone or iPad: tap <strong>Share</strong> <span aria-hidden="true">(the square with an arrow)</span>, then <strong>Add to Home Screen</strong>.</p>`
        : isAndroid()
          // Chrome only offers its own install pop-up after you've used the page a little,
          // so until then, explain the menu route. "Create shortcut" just opens a browser tab.
          ? `<p class="small muted">In Chrome: tap <strong>⋮</strong> (top right) → <strong>Add to home screen</strong> → <strong>Install</strong>. Choose <strong>Install</strong>, not “Create shortcut”, so corely opens as its own app.</p>`
          : `<p class="small muted">In Chrome or Edge, use the install icon in the address bar, or the menu → <strong>Install corely</strong>. <a href="#/about">More ways</a></p>`;
    return `<div class="install-card${compact ? " compact" : ""}">
      <div><h4>Keep corely on your home screen</h4>
      <p class="small muted">Opens like an app, full screen, and works without Wi-Fi.</p></div>
      ${how}
    </div>`;
  }

  function refresh() {
    CORELY.u.$$("[data-install]").forEach(el => { el.innerHTML = card(el.dataset.install === "compact"); });
  }

  // One click listener for every install button on any page
  document.addEventListener("click", async e => {
    if (!e.target.closest('[data-action="install"]') || !deferred) return;
    deferred.prompt();
    try { await deferred.userChoice; } catch (err) { /* ignore */ }
    deferred = null;
    refresh();
  });

  CORELY.install = { card, refresh, installed };
})();
