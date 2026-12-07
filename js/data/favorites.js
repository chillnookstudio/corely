/* =========================================================
   favorites.js — YouTube workouts you love
   ---------------------------------------------------------
   TO ADD ONE: copy a { ... } block and paste your link.
   - title:   what to call it in the app
   - creator: the channel name
   - url:     paste the full YouTube link
              (e.g. https://www.youtube.com/watch?v=XXXXXXXX)
   - note:    optional, a few words on why you love it
   - tag:     optional, e.g. "core", "cardio", "stretch"

   Blocks with url: "" show as "add your link here" placeholders,
   so delete them once you've filled in your own.
   Links open on YouTube in a new tab (they need internet).
   ========================================================= */

window.CORELY = window.CORELY || {};

CORELY.FAVORITES = [
  {
    title: "Kang Hana workouts",
    creator: "Kang Hana",
    // This one is a YouTube SEARCH link. Swap it for a specific video
    // or the channel link you like best.
    url: "https://www.youtube.com/results?search_query=Kang+Hana+workout",
    note: "Clean, upbeat home workouts.",
    tag: "core"
  },
  { title: "Your favorite #1", creator: "", url: "", note: "", tag: "" },
  { title: "Your favorite #2", creator: "", url: "", note: "", tag: "" },
  { title: "Your favorite #3", creator: "", url: "", note: "", tag: "" }
];
