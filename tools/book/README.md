# Book generator (speaking-first course, lessons 1–55)

- `sp.py` holds the word list, lessons 1–12 and the checker; `u2.py` … `u8.py` hold units 2–8.
- Run `python3 sp.py` (from this folder, with the unit files next to it). It checks that every word is taught before it is used and lists words that never come back, then writes `sp.js`.
- Paste `sp.js` over `const BKSP = [...]` in `book-content.js`, and bump the `book-content.js?v=` number in `index.html` and `sw.js`.
