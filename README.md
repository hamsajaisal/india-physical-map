# India Physical Map · ഇന്ത്യ: ഭൂപ്രകൃതി മാപ്പ്

A talking physical map of India for Classes 7 to 10, in Malayalam and English: rivers, mountains, peaks, passes, plateaus, coasts and islands, with nature sounds. It works with a keyboard and a screen reader.

Open it: https://hamsajaisal.com/india-physical-map/

## Files
- `content.js`: all the information, in both languages. Correct or add text here.
- `sound.js`: the sounds of water, sea and wind, made with the Web Audio API. No recordings are used.
- `app.js`, `index.html`, `style.css`: the page.
- `sw.js`: lets the page work without internet. When any file changes, raise the number in `sw.js` and the `?v=` numbers in `index.html`.
- `map-data.js`, `relief.webp`: made by `tools/build-map.js` from open data.

## Data and licences
- Code: MIT (see `LICENSE`).
- State boundaries (`india-states.js`): [DataMeet India community](https://github.com/datameet/maps), CC BY 4.0, simplified. They follow the Survey of India outline.
- Heights: [Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/), see their [attribution](https://github.com/tilezen/joerd/blob/master/docs/attribution.md).
- Rivers: [Natural Earth](https://www.naturalearthdata.com/), public domain. The Sabarmati, Luni, Damodar, upper Mahanadi, Periyar, Bharathapuzha and Pamba are drawn by hand and are approximate.
- The outlines of the physical divisions and the lines of the mountain ranges are approximate.

For people who see the map, it shows names, signs for peaks, passes and lakes, and a colour key. It can be made bigger, dragged, and shown on the full screen.
