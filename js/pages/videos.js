/* =========================================================
   pages/videos.js — favorite YouTube workouts
   Route: #/videos
   Edit the list in js/data/favorites.js.
   ========================================================= */

window.CORELY = window.CORELY || {};
CORELY.pages = CORELY.pages || {};

(function () {
  const { esc, icon } = CORELY.u;

  // Only allow real YouTube links (protects against typos and odd links)
  function safeUrl(u) {
    try {
      const url = new URL(u);
      return /(^|\.)youtube\.com$|(^|\.)youtu\.be$/.test(url.hostname) && url.protocol === "https:" ? url.href : "";
    } catch (e) { return ""; }
  }

  function render(view) {
    const favs = CORELY.FAVORITES;
    view.innerHTML = `<section class="page fade-in">
      <header class="page-head">
        <p class="eyebrow">extra inspiration</p>
        <h1>Favorite videos</h1>
        <p class="muted">YouTube workouts we love, for days you want to follow along. They open on YouTube and need internet.</p>
      </header>
      <ul class="fav-list">
        ${favs.map(f => {
          const url = safeUrl(f.url);
          if (!url) {
            return `<li class="card fav placeholder">
              <span class="plan-ic">${icon("plus")}</span>
              <div><h3>${esc(f.title || "Your favorite")}</h3>
              <p class="small muted">Placeholder: paste a YouTube link into <code>js/data/favorites.js</code>.</p></div>
            </li>`;
          }
          return `<li><a class="card fav" href="${esc(url)}" target="_blank" rel="noopener">
            <span class="plan-ic">${icon("play")}</span>
            <div><h3>${esc(f.title)}</h3>
            <p class="small muted">${esc(f.creator)}${f.tag ? ` · ${esc(f.tag)}` : ""}</p>
            ${f.note ? `<p class="small">${esc(f.note)}</p>` : ""}</div>
            ${icon("external", "fav-ext")}
          </a></li>`;
        }).join("")}
      </ul>
      ${CORELY.pages.about.footer()}
    </section>`;
  }

  CORELY.pages.videos = { render };
})();
