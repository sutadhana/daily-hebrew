# Book generator (speaking-first course, lessons 1–55)

- `sp.py` holds the word list, lessons 1–12 and the checker; `u2.py` … `u8.py` hold units 2–8.
- Run `python3 sp.py` (from this folder, with the unit files next to it). It checks that every word is taught before it is used and lists words that never come back, then writes `sp.js`.
- Paste `sp.js` over `const BKSP = [...]` in `book-content.js`, and bump the `book-content.js?v=` number in `index.html` and `sw.js`.

Note (18 Dec 2026): lesson 10 (`sp10`, "We, you all, they") was rewritten directly in `book-content.js`. It now teaches the plural with גר only (plus people words); the plurals of רוצה, לומד and מדבר wait for their own family lessons (12, 20, 26). `sp.py` still holds the older lesson 10, so update it before regenerating from it.

Note (29 Dec 2026): the whole Book was reviewed. From now on `BKSP` in `book-content.js` is the source: edit it directly. `sp.py` and the unit files are older than it, so do not regenerate from them.
- Spelling: full modern spelling, with vowels (מְטַיְּילִים, מְקַוֶּוה, דִּיבַּרְתִּי), so it is still right when the vowels are switched off. Israel and England keep their usual spelling.
- A word may have a 4th item, `1`: it was added later, and its review card goes to the end so students' saved cards keep their numbers.
- Two versions with ` // `: man / woman, or two possible answers. The label comes from the glosses ("(a man)", "(to a man)", "(masculine)").
- Recordings: always send the sentence to the voice WITH all its vowels, and with emojis removed. Without vowels it often reads the wrong tense or the wrong person. Same letters with two readings: the key goes in `AU_AMB2` in `index.html`.
