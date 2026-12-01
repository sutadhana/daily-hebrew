# Daily Hebrew

Hebrew practice app by Mor (hebrew-with-mor.com). Static site: `index.html` is the whole app.
Hosted with GitHub Pages at https://practice.hebrew-with-mor.com

When you publish a new `index.html`, change `VERSION` in `sw.js` so phones pick up the update.

The Book tab lives in `book.js` (engine) and `book-content.js` (hand-written chapters). When either changes, raise the `?v=` number on their script tags in `index.html` and in `sw.js`.
Students' book records are kept in Firestore under `hebrewbook/{uid}` (the student and the teacher may read and write).

When publishing a change, run `./bump.sh`: it raises the version in sw.js, index.html (APP_VER) and version.txt. Open apps check version.txt and reload themselves when it changes (on opening, when brought back to the screen, and every 30 minutes; never in the middle of a review card or typing).
