/* Settings for the anonymous visit counter (GoatCounter, js/count.js).
   Loads BEFORE count.js.
   corely changes "pages" with #/ links, so this file:
   - counts ONLY the page name, from a fixed list. It never counts
     workout names, move ids or anything typed.
   - counts again whenever the visitor moves to another #/ page
   No cookies, no personal data. Dashboard: https://chillnookstudio.goatcounter.com
   To stop counting YOUR OWN visits on a device: open the site with
   #toggle-goatcounter at the end of the address (do it again to undo). */
(function () {
  var PAGES = ["", "moves", "build", "workouts", "play", "plan", "learn", "videos", "about", "privacy"];
  function pageName() {
    var h = (location.hash || "").replace(/^#\/?/, "").split("?")[0].split("/")[0];
    if (PAGES.indexOf(h) === -1) h = "other";
    return "/corely/" + (h ? "#/" + h : "");
  }
  window.goatcounter = Object.assign(window.goatcounter || {}, {
    path: function () { return pageName(); }
  });
  var last = null;
  window.addEventListener("hashchange", function () {
    var now = pageName();
    if (now === last || location.hash === "#toggle-goatcounter") return;
    last = now;
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count();
  });
  window.addEventListener("load", function () { last = pageName(); });
})();
