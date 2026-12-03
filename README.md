# Daily Hebrew

Hebrew practice app by Mor (hebrew-with-mor.com). Static site: `index.html` is the whole app.
Hosted with GitHub Pages at https://practice.hebrew-with-mor.com

When you publish a new `index.html`, change `VERSION` in `sw.js` so phones pick up the update.

The Book tab lives in `book.js` (engine) and `book-content.js` (hand-written chapters). When either changes, raise the `?v=` number on their script tags in `index.html` and in `sw.js`.
Students' book records are kept in Firestore under `hebrewbook/{uid}` (the student and the teacher may read and write).

When publishing a change, run `./bump.sh`: it raises the version in sw.js, index.html (APP_VER) and version.txt. Open apps check version.txt and reload themselves when it changes (on opening, when brought back to the screen, and every 30 minutes; never in the middle of a review card or typing).

## The speaking-first path (rebuild in progress, started Dec 2026)
The Book is being rebuilt unit by unit so that students speak from the first lesson: about 8 new words per lesson, every word comes back in later lessons, and every word carries its own transliteration and meaning for that sentence.
Unit 1 (lessons `sp1`–`sp9`, `BKSP` in `book-content.js`) is written in `tools/book_unit1.py`: the word table says in which lesson each word enters, and the script refuses a sentence that uses a word too early and reports words that never come back. Run it, then paste `sp.js` over `const BKSP` in `book-content.js`.
