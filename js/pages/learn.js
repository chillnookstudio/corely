/* =========================================================
   pages/learn.js — research-backed tips
   Route: #/learn
   The words live in js/data/learn.js, so edit them there.
   ========================================================= */

window.CORELY = window.CORELY || {};
CORELY.pages = CORELY.pages || {};

(function () {
  const { esc, icon } = CORELY.u;

  function render(view) {
    view.innerHTML = `<section class="page learn fade-in">
      <header class="page-head">
        <p class="eyebrow">good to know</p>
        <h1>Learn</h1>
        <p class="muted">Short tips, each backed by research or official guidelines. Tap a source to read more.</p>
      </header>

      <nav class="toc card" aria-label="On this page">
        <ul>${CORELY.LEARN.map(t => `<li><a href="#/learn" data-jump="${t.id}">${esc(t.title)}</a></li>`).join("")}</ul>
      </nav>

      ${CORELY.LEARN.map(t => `<article class="card tip" id="tip-${t.id}">
        <h2>${esc(t.title)}</h2>
        <p class="tip-summary">${esc(t.summary)}</p>
        ${t.body.map(p => `<p>${esc(p)}</p>`).join("")}
        ${t.points ? `<ul class="tips">${t.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
        ${t.sources.length ? `<details class="sources"><summary>Sources (${t.sources.length})</summary><ul>
          ${t.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ${icon("external", "tiny")}</a></li>`).join("")}
        </ul></details>` : ""}
      </article>`).join("")}

      <p class="disclaimer">${icon("heart")} corely shares general fitness information, not medical advice. If you have an injury, a health condition, or anything feels wrong, check with a doctor or a trusted adult first.</p>
      ${CORELY.pages.about.footer()}
    </section>`;

    // Jump links (the # in the address is used by the app's pages, so scroll by hand)
    view.querySelectorAll("[data-jump]").forEach(a => a.addEventListener("click", e => {
      e.preventDefault();
      const el = document.getElementById("tip-" + a.dataset.jump);
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true });
    }));
  }

  CORELY.pages.learn = { render };
})();
