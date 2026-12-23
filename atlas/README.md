# The Atlas of Empires

A guided world map for learning how 30 countries were colonized, how people resisted, and what came after.

Part of the Dailies tracker. Run `python -m http.server 8000` in the repository root and open `http://localhost:8000/atlas/`. There is nothing to build. Progress is saved in the tracker's data and syncs with it.

## Adding a country

1. Copy an entry in `data/level1.js`, `level2.js`, or `level3.js`. The order in the file is the lesson order.
2. Set `ids` to the country's ISO 3166-1 numeric code, for example `['404']` for Kenya.
3. Link glossary words with `[[term]]` or `[[term|shown text]]`. Definitions live in `data/core.js`.
4. Add Wikipedia links in `data/links.js`, listed by country id as `'exact words in the lesson|Article title'`. Each article is linked where the lesson first mentions it.
5. In quizzes and trivia, list the correct answer first. The app shuffles the options.
6. Run `node atlas/scripts/check-data.cjs` from the repository root. Add `--links` to test the source and Wikipedia links too.

## Credits

Map shapes: Natural Earth (public domain), packaged by world-atlas. Libraries: D3 and TopoJSON (ISC). Fonts: IM Fell English and EB Garamond (SIL Open Font License). License files are in `vendor`.
