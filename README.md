# corely

**Core workouts, made gentle.** A free, private workout app for building a strong, athletic core.

🔗 **Live:** https://chillnookstudio.github.io/corely/
🌙 **A [Chill Nook Studio](https://chillnookstudio.github.io/) project**

corely is a calm, good-looking core-training app made for teens (especially teen girls) who want to build lean muscle and feel fit and athletic. Everyone is welcome. It's about strength, energy and consistency. There's **no calorie counting, no weight tracking and no before/after photos**.

- ✅ Free, always
- ✅ No sign-ups or accounts
- ✅ No ads
- ✅ Your data stays on your device (browser localStorage), never on a server
- ✅ Works offline and installs like an app

> corely shares general fitness information. **It is not medical advice.** If you have an injury or a health condition, or something feels wrong, check with a doctor or a trusted adult first.

---

## 1. Features

| | |
|---|---|
| **Home** | A warm welcome, a motivational note that changes daily, today's plan, quick links, and a gentle "days you moved this week" row (never a streak to lose). |
| **Move library** | 25 no-equipment moves (18 core, 7 cardio). Each has a how-to, form tips, an in-house SVG illustration, a front/back body chart of the muscles worked, a recommended time range, and a difficulty level. Filter by type or level, or search. |
| **Workout builder** | Tap **+** to add moves. Set work, rest and rounds. Drag (or use ↑ ↓) to reorder, give any move its own time, name it, and save. The draft saves as you go, so nothing is lost. |
| **Starter workouts** | 6 premade workouts (2 easy, 2 medium, 2 hard), mostly core with cardio mixed in, about 10–15 minutes each. "Make it mine" copies one into the builder. |
| **Play mode** | Full screen and distraction-free: the move's illustration, a big countdown ring, "next up", rest periods, pause / skip / back, soft chimes and vibration (with mute), and a "you did it" screen. Keeps the screen awake. Side moves split into left and right automatically. |
| **Weekly plan** | Pick a workout, cardio day, walk, gentle stretch or rest day for each day. It warns you if there's no rest day and has a "suggested week" button. |
| **Learn** | Short, research-backed tips with linked sources: spot reduction, a healthy weekly rotation, rest and recovery, not working out right after eating, short workouts, fueling your body, and how the move times work. |
| **Favorite videos** | Links to YouTube workouts (like Kang Hana's), with placeholders for your own. |
| **Install** | A gentle "Install corely" button (Android/desktop) or tip (iPhone). |

## 2. Screenshots

_Add your own screenshots to the `screenshots/` folder with these names, and they'll show up here._

| Home | Move library | Builder | Play mode |
|---|---|---|---|
| ![Home](screenshots/home.png) | ![Moves](screenshots/moves.png) | ![Builder](screenshots/builder.png) | ![Play mode](screenshots/play.png) |

<!-- Tip: on your phone, take screenshots of each page, then upload them to the screenshots/ folder on GitHub (Add file → Upload files). -->

## 3. Install it as an app

corely is a PWA (progressive web app): it installs from the browser, with no app store needed.

- **iPhone / iPad (Safari):** open the site → tap **Share** (square with arrow) → **Add to Home Screen**.
- **Android (Chrome):** open the site → tap ⋮ (top right) → **Add to home screen** → **Install**. Pick **Install**, not "Create shortcut" (a shortcut just opens a browser tab). After you've used the app for a little while, an **Install corely** button also appears on the home page.
- **Still not offered?** Make sure you're in the Chrome app itself, not a browser inside Instagram, Discord or similar, and not in an Incognito tab.
- **Computer (Chrome or Edge):** click the install icon at the right of the address bar, or the **Install corely** button on the home page.

Once installed, it opens full screen without the browser bar and works without Wi-Fi.

## 4. Files

```
corely/
├── index.html              the one page; every screen is drawn into it
├── manifest.webmanifest    app name, colors and icons (for installing)
├── sw.js                   service worker: offline mode, scoped to /corely/ only
├── css/
│   ├── theme.css           ⭐ colors, fonts, buttons, cards (change the palette here)
│   ├── app.css             layout and every page's styles
│   └── play.css            full-screen play mode
├── js/
│   ├── data/               ⭐ the content (easy to edit)
│   │   ├── moves.js        every move: how-to, tips, muscles, times, level
│   │   ├── workouts.js     the 6 starter workouts
│   │   ├── notes.js        daily motivational notes
│   │   ├── learn.js        Learn page tips + sources
│   │   └── favorites.js    your YouTube favorites
│   ├── illustrations.js    move drawings (poses) + the body chart
│   ├── util.js             small helpers + icons
│   ├── store.js            saving to the device (localStorage)
│   ├── sound.js            soft chimes + vibration
│   ├── install.js          the "Install corely" button / tip
│   ├── play.js             play mode timer
│   ├── app.js              page router + offline setup
│   ├── pages/              one file per page (home, moves, builder, workouts, plan, learn, videos, about)
│   ├── count-setup.js      visit-counter settings (page names only)
│   └── count.js            GoatCounter script (ISC license)
├── fonts/                  Nunito + Cormorant Garamond (self-hosted, OFL)
├── icons/                  app icons (favicon, 192, 512, maskable, Apple)
├── screenshots/            put README screenshots here
├── LICENSE                 all rights reserved (fonts + count.js excepted)
└── dev/                    test pages + icon source (not published; in .gitignore)
```

## 5. How to update things

- **Add a move:** copy a block in `js/data/moves.js`. Reuse any `pose` from `js/illustrations.js`, or copy a pose there and nudge its numbers.
- **Change a starter workout:** edit `js/data/workouts.js`.
- **Add a Learn tip:** copy a block in `js/data/learn.js`, and only add claims with a good source.
- **Add your YouTube favorites:** paste links into `js/data/favorites.js`. Placeholders show until you do.
- **Change colors:** edit the variables at the top of `css/theme.css`.
- **⚠️ After any change:** if you added or renamed a file, add it to `FILES` in `sw.js`. Either way, bump `VERSION` in `sw.js` (for example `corely-v1` → `corely-v2`) so installed apps pick up the update.

## 6. Run it locally

You need any simple web server (opening `index.html` directly works too, but offline mode needs a server).

```bash
cd ~/Desktop/claude            # the folder that CONTAINS corely/
python3 -m http.server 8000
# then open http://localhost:8000/corely/
```

Serving from the parent folder makes the address `/corely/`, just like the live site. Logic checks: `node dev/test.js`.

## 7. How it's deployed

- Repo: `chillnookstudio/corely` on GitHub, published with **GitHub Pages** (branch `main`, folder `/`).
- Because the studio homepage repo is `chillnookstudio.github.io`, this repo automatically appears at **chillnookstudio.github.io/corely/**.
- To publish an update:
  ```bash
  cd ~/Desktop/claude/corely
  git add -A
  git commit -m "Describe your change"
  git push
  ```
  GitHub Pages updates within about a minute.
- The app's `start_url` and `scope` are `/corely/`, and the service worker lives in `/corely/`, so the installed app is just corely, not the whole studio site. The service worker only touches its own `corely-…` caches.

## 8. Privacy

- Workouts, plan, history and settings are saved in your browser's localStorage under `corely.v1`. They never leave the device. You can erase them on the About page.
- Anonymous visit counts use the studio's GoatCounter (`chillnookstudio.goatcounter.com`), which uses no cookies. Only page names are counted (from a fixed list), never workout names or anything typed. To stop counting your own visits, open `https://chillnookstudio.github.io/corely/#toggle-goatcounter` on each of your devices.
- Fonts are self-hosted. A security lock (CSP) only lets corely's own files run.
- Full details are in the app at **#/privacy**.

## 9. Part of Chill Nook Studio

corely is its own app, and it belongs to **[Chill Nook Studio](https://chillnookstudio.github.io/)**: small, gentle web things made by a student, for students and anyone who needs them.

© 2026 Olivia · Chill Nook Studio. All rights reserved. See `LICENSE`.

## 10. Update history

- **v1 (2026-12-06):** first release: move library (25 moves), workout builder, 6 starters, play mode, weekly plan, Learn page (7 tips, 10 sources), favorite videos, PWA install and offline mode.
- **v2 (2026-12-08):** clearer Android install steps (⋮ → Add to home screen → Install, not "Create shortcut"). Before, Android showed computer instructions until Chrome's own install pop-up was ready. sw `corely-v2`.
