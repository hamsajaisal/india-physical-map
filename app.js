// India Physical Map: lists, map cursor, river journeys and speech.
(() => {
  const T = {
    en: {
      title: 'India Physical Map', tagline: 'Rivers, mountains, plains and coasts, with the sounds of nature. For Classes 7 to 10.', skip: 'Go to the list of places',
      other: 'മലയാളം', helpTitle: 'How to use this map',
      help1: 'Choose a place from the list to hear about it and hear its sound. It is also marked on the map.',
      help2: 'For a river, press “Next point” to travel down the river. The small stream slowly becomes a wide river.',
      help3: 'On the map, the arrow keys move you about 50 km at a time. With Shift, about 10 km. The sound changes with the land: wind in the mountains, water near a river, waves by the sea.',
      help4: 'On a phone, use the buttons under the map to go north, south, east or west. On the map, Space tells you where you are. Enter opens the nearest place. Escape stops the sound.',
      help5: 'Use headphones if you can. Places in the west sound more to the left, and places in the east more to the right. If you hear nothing, open this page in Chrome, Edge, Firefox or Safari. Browsers inside other apps may stay silent.',
      help6: 'After you open this page once with internet, it also works without internet. The page remembers if you turn the sound off.',
      help7: 'If your screen reader does not speak while you move on the map, turn on “Read aloud”.',
      soundOn: 'Sound: on', soundOff: 'Sound: off', volume: 'Volume', speak: 'Read aloud (if you do not use a screen reader)', soundbox: 'Sound', zoombox: 'Map size',
      mapTitle: 'Explore the map', mapKeys: 'Arrow keys move. Space: where am I. Enter: open the nearest place. Escape: stop the sound.',
      north: 'Go north', south: 'Go south', east: 'Go east', west: 'Go west', whereami: 'Where am I?', movebox: 'Move on the map',
      showNames: 'Show names on the map', fullOn: 'Full screen', fullOff: 'Leave full screen', legend: 'Colours and signs on the map', lg1: 'Below about 200 metres', lg2: 'About 200 to 700 metres', lg3: 'About 700 to 2,200 metres', lg4: 'About 2,200 to 4,800 metres', lg5: 'Above about 4,800 metres, often snow', lgRiver: 'River', lgPeak: 'Peak', lgPass: 'Mountain pass', lgLake: 'Lake', lgEnd: 'End point or other special place', lgYou: 'Where you are now',
      help8: 'With a mouse or touch, press a river, a sign or any place on the map. When the map is made bigger, drag it to see other parts, and more names appear. Full screen is good for a projector.',
      zoomIn: 'Make the map bigger', zoomOut: 'Make the map smaller', hear: 'Hear the sound again', back: 'Back to the list',
      followTitle: 'Travel down this river', next: 'Next point', prev: 'Previous point', trip: 'Play the whole journey', tripStop: 'Pause the journey', tripGo: 'Continue the journey', paused: 'Journey paused.', speed: 'Speed of the journey', slow: 'Slow', normal: 'Normal', fast: 'Fast', readAgain: 'Read the details again', nearTitle: 'Places nearby', search: 'Search for a place', found: n => n ? `Places found: ${n}` : 'No place found', city: n => `City: ${n}`, from: (n, k, d) => `Nearest city ${n}. You are ${k} kilometres ${d} of it`, away: (k, d) => `${k} km ${d}`, dirs: ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'], gujarat: 'Gujarat Plain', midland: 'Midland of Kerala', listTitle: 'Places',
      political: 'India political map', ask: 'Ask a question or report a problem', more: 'More tools',
      approx: 'The outlines of the physical divisions, and the lines of the mountains and the Kerala rivers, are approximate. Heights while moving are averages for an area about 10 km wide.',
      height: m => `average height about ${m} metres`, peakHeight: m => `height of the peak ${m} metres`, border: 'On the border of India', outside: 'Outside India', near: n => `Near ${n}`, source: 'The river starts here', mouth: 'The river ends here', joins: (a, b) => `${a} joins ${b} here`, point: (i, n) => `Point ${i} of ${n}`,
      blocked: 'The browser is holding the sound back. Press any button once more.', edge: 'Edge of the map', arabian: 'Arabian Sea', bengal: 'Bay of Bengal', ocean: 'Indian Ocean', noVoice: 'This device has no voice for this language.',
    },
    ml: {
      title: 'ഇന്ത്യ: ഭൂപ്രകൃതി മാപ്പ്', tagline: 'നദികൾ, പർവ്വതങ്ങൾ, സമതലങ്ങൾ, തീരങ്ങൾ, പ്രകൃതിയുടെ ശബ്ദങ്ങളോടെ. 7 മുതൽ 10 വരെ ക്ലാസുകൾക്ക്.', skip: 'സ്ഥലങ്ങളുടെ പട്ടികയിലേക്ക് പോകാം',
      other: 'English', helpTitle: 'ഈ മാപ്പ് എങ്ങനെ ഉപയോഗിക്കാം',
      help1: 'പട്ടികയിൽ നിന്ന് ഒരു സ്ഥലം തിരഞ്ഞെടുത്താൽ അതിന്റെ വിവരവും ശബ്ദവും കേൾക്കാം. മാപ്പിലും അത് അടയാളപ്പെടുത്തും.',
      help2: 'നദിയാണെങ്കിൽ “അടുത്ത സ്ഥലം” അമർത്തി നദിയോടൊപ്പം താഴേക്ക് യാത്ര ചെയ്യാം. ചെറിയ അരുവി പതുക്കെ വലിയ നദിയാകുന്നത് കേൾക്കാം.',
      help3: 'മാപ്പിൽ ആരോ കീ അമർത്തിയാൽ ഏകദേശം 50 കിലോമീറ്റർ വീതം നീങ്ങും. Shift കൂടി അമർത്തിയാൽ 10 കിലോമീറ്റർ വീതം. സ്ഥലത്തിനനുസരിച്ച് ശബ്ദം മാറും: മലയിൽ കാറ്റ്, നദിക്കടുത്ത് വെള്ളം, കടൽത്തീരത്ത് തിര.',
      help4: 'ഫോണിൽ, മാപ്പിന് താഴെയുള്ള ദിശാ ബട്ടണുകൾ ഉപയോഗിച്ച് നീങ്ങാം. മാപ്പിൽ Space അമർത്തിയാൽ എവിടെയാണെന്ന് പറയും. Enter അമർത്തിയാൽ അടുത്തുള്ള സ്ഥലം തുറക്കും. Escape അമർത്തിയാൽ ശബ്ദം നിൽക്കും.',
      help5: 'കഴിയുമെങ്കിൽ ഹെഡ്ഫോൺ ഉപയോഗിക്കുക. പടിഞ്ഞാറുള്ള സ്ഥലങ്ങളുടെ ശബ്ദം കൂടുതൽ ഇടത്തും കിഴക്കുള്ളവയുടേത് കൂടുതൽ വലത്തും കേൾക്കും. ഒന്നും കേൾക്കുന്നില്ലെങ്കിൽ ഈ പേജ് Chrome, Edge, Firefox, Safari എന്നിവയിലൊന്നിൽ തുറക്കുക. മറ്റ് ആപ്പുകൾക്കുള്ളിലെ ബ്രൗസറിൽ ശബ്ദം വരാതിരിക്കാം.',
      help6: 'ഇന്റർനെറ്റ് ഉള്ളപ്പോൾ ഈ പേജ് ഒരിക്കൽ തുറന്നാൽ പിന്നെ ഇന്റർനെറ്റ് ഇല്ലാതെയും പ്രവർത്തിക്കും. ശബ്ദം ഓഫാക്കിയാൽ അടുത്ത തവണയും ഓഫായിരിക്കും.',
      help7: 'മാപ്പിൽ നീങ്ങുമ്പോൾ സ്ക്രീൻ റീഡർ ഒന്നും പറയുന്നില്ലെങ്കിൽ “ഉറക്കെ വായിക്കുക” ഓണാക്കുക.',
      soundOn: 'ശബ്ദം: ഓൺ', soundOff: 'ശബ്ദം: ഓഫ്', volume: 'ശബ്ദത്തിന്റെ അളവ്', speak: 'ഉറക്കെ വായിക്കുക (സ്ക്രീൻ റീഡർ ഉപയോഗിക്കാത്തവർക്ക്)', soundbox: 'ശബ്ദം', zoombox: 'മാപ്പിന്റെ വലിപ്പം',
      mapTitle: 'മാപ്പിലൂടെ സഞ്ചരിക്കാം', mapKeys: 'ആരോ കീകൾ: നീങ്ങാൻ. Space: എവിടെയാണെന്ന് അറിയാൻ. Enter: അടുത്തുള്ള സ്ഥലം തുറക്കാൻ. Escape: ശബ്ദം നിർത്താൻ.',
      north: 'വടക്കോട്ട്', south: 'തെക്കോട്ട്', east: 'കിഴക്കോട്ട്', west: 'പടിഞ്ഞാറോട്ട്', whereami: 'ഞാൻ എവിടെയാണ്?', movebox: 'മാപ്പിൽ നീങ്ങാൻ',
      showNames: 'മാപ്പിൽ പേരുകൾ കാണിക്കുക', fullOn: 'മുഴുവൻ സ്ക്രീനിൽ കാണാം', fullOff: 'മുഴുവൻ സ്ക്രീൻ മാറ്റാം', legend: 'മാപ്പിലെ നിറങ്ങളും അടയാളങ്ങളും', lg1: 'ഏകദേശം 200 മീറ്ററിൽ താഴെ', lg2: 'ഏകദേശം 200 മുതൽ 700 മീറ്റർ വരെ', lg3: 'ഏകദേശം 700 മുതൽ 2,200 മീറ്റർ വരെ', lg4: 'ഏകദേശം 2,200 മുതൽ 4,800 മീറ്റർ വരെ', lg5: 'ഏകദേശം 4,800 മീറ്ററിന് മുകളിൽ, മിക്കതും മഞ്ഞുമൂടിയത്', lgRiver: 'നദി', lgPeak: 'കൊടുമുടി', lgPass: 'ചുരം', lgLake: 'തടാകം', lgEnd: 'അറ്റം അല്ലെങ്കിൽ മറ്റ് പ്രത്യേക സ്ഥലം', lgYou: 'ഇപ്പോൾ നിൽക്കുന്ന സ്ഥലം',
      help8: 'മൗസോ ടച്ചോ ഉപയോഗിക്കുന്നവർക്ക് മാപ്പിലെ നദിയിലോ അടയാളത്തിലോ ഏതെങ്കിലും സ്ഥലത്തോ അമർത്താം. മാപ്പ് വലുതാക്കിയാൽ വലിച്ചുനീക്കി മറ്റു ഭാഗങ്ങൾ കാണാം, കൂടുതൽ പേരുകളും തെളിയും. പ്രൊജക്ടറിൽ കാണിക്കാൻ മുഴുവൻ സ്ക്രീൻ ഉപയോഗിക്കാം.',
      zoomIn: 'മാപ്പ് വലുതാക്കാം', zoomOut: 'മാപ്പ് ചെറുതാക്കാം', hear: 'ശബ്ദം വീണ്ടും കേൾക്കാം', back: 'പട്ടികയിലേക്ക് മടങ്ങാം',
      followTitle: 'ഈ നദിയോടൊപ്പം യാത്ര ചെയ്യാം', next: 'അടുത്ത സ്ഥലം', prev: 'മുൻ സ്ഥലം', trip: 'യാത്ര മുഴുവൻ കേൾക്കാം', tripStop: 'യാത്ര നിർത്തിവെക്കാം', tripGo: 'യാത്ര തുടരാം', paused: 'യാത്ര നിർത്തിവെച്ചു.', speed: 'യാത്രയുടെ വേഗം', slow: 'പതുക്കെ', normal: 'സാധാരണ', fast: 'വേഗത്തിൽ', readAgain: 'വിവരണം വീണ്ടും കേൾക്കാം', nearTitle: 'അടുത്തുള്ള സ്ഥലങ്ങൾ', search: 'സ്ഥലം തിരയാം', found: n => n ? `കിട്ടിയ സ്ഥലങ്ങൾ: ${n}` : 'ഒരു സ്ഥലവും കിട്ടിയില്ല', city: n => `നഗരം: ${n}`, from: (n, k, d) => `അടുത്ത നഗരം ${n}. അവിടെ നിന്ന് ${k} കിലോമീറ്റർ ${d}`, away: (k, d) => `${k} കിലോമീറ്റർ ${d}`, dirs: ['വടക്ക്', 'വടക്കുകിഴക്ക്', 'കിഴക്ക്', 'തെക്കുകിഴക്ക്', 'തെക്ക്', 'തെക്കുപടിഞ്ഞാറ്', 'പടിഞ്ഞാറ്', 'വടക്കുപടിഞ്ഞാറ്'], gujarat: 'ഗുജറാത്ത് സമതലം', midland: 'കേരളത്തിലെ ഇടനാട്', listTitle: 'സ്ഥലങ്ങൾ',
      political: 'ഇന്ത്യയുടെ രാഷ്ട്രീയ മാപ്പ്', ask: 'സംശയം ചോദിക്കാം / പ്രശ്നം അറിയിക്കാം', more: 'മറ്റു ടൂളുകൾ',
      approx: 'ഭൂപ്രകൃതി വിഭാഗങ്ങളുടെ അതിരുകളും, പർവ്വതനിരകളുടെയും കേരളത്തിലെ നദികളുടെയും വരകളും ഏകദേശമാണ്. സഞ്ചരിക്കുമ്പോൾ പറയുന്ന ഉയരം ഏകദേശം 10 കിലോമീറ്റർ വീതിയുള്ള പ്രദേശത്തിന്റെ ശരാശരിയാണ്.',
      height: m => `ശരാശരി ഉയരം ഏകദേശം ${m} മീറ്റർ`, peakHeight: m => `കൊടുമുടിയുടെ ഉയരം ${m} മീറ്റർ`, border: 'ഇന്ത്യയുടെ അതിർത്തിയിൽ', outside: 'ഇന്ത്യയ്ക്ക് പുറത്ത്', near: n => `${n} അടുത്ത്`, source: 'നദി ഇവിടെ തുടങ്ങുന്നു', mouth: 'നദി ഇവിടെ അവസാനിക്കുന്നു', joins: (a, b) => `സംഗമം: ${a}, ${b}`, point: (i, n) => `${n}-ൽ ${i}`,
      blocked: 'ബ്രൗസർ ശബ്ദം തടഞ്ഞിരിക്കുന്നു. ഏതെങ്കിലും ബട്ടൺ ഒരിക്കൽ കൂടി അമർത്തുക.', edge: 'മാപ്പിന്റെ അറ്റം', arabian: 'അറബിക്കടൽ', bengal: 'ബംഗാൾ ഉൾക്കടൽ', ocean: 'ഇന്ത്യൻ മഹാസമുദ്രം', noVoice: 'ഈ ഭാഷ വായിക്കാനുള്ള ശബ്ദം ഈ ഉപകരണത്തിലില്ല.',
    },
  };
  const $ = id => document.getElementById(id), html = document.documentElement, S = NatureSound;
  let lang = html.lang === 'ml' ? 'ml' : 'en';
  const t = k => T[lang][k], byId = Object.fromEntries(PLACES.map(p => [p.id, p]));

  // ---------- geometry ----------
  const K = MAP.w / (MAP.lon1 - MAP.lon0), my = la => Math.log(Math.tan(Math.PI / 4 + la * Math.PI / 360)) * 180 / Math.PI, top = my(MAP.lat1);
  const X = lo => (lo - MAP.lon0) * K, Y = la => (top - my(la)) * K, XY = c => [X(c[0]), Y(c[1])];
  const path = (pts, close) => 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + (close ? 'Z' : '');
  const km = (a, b) => Math.hypot((a[0] - b[0]) * Math.cos((a[1] + b[1]) * Math.PI / 360), a[1] - b[1]) * 111.2;
  const inRing = (p, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
  const inPolys = (p, polys) => polys.some(q => inRing(p, q[0]) && !q.slice(1).some(h => inRing(p, h)));
  const STATES = INDIA_STATES.features.map(f => {
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates, all = polys.flatMap(q => q[0]);
    return { name: f.properties.name, polys, box: [Math.min(...all.map(c => c[0])), Math.min(...all.map(c => c[1])), Math.max(...all.map(c => c[0])), Math.max(...all.map(c => c[1]))] };
  });
  const stateAt = p => STATES.find(s => p[0] >= s.box[0] && p[0] <= s.box[2] && p[1] >= s.box[1] && p[1] <= s.box[3] && inPolys(p, s.polys));
  // rivers often run along a border, so also look a few kilometres to each side
  const stateNear = p => stateAt(p) || [[.1, 0], [-.1, 0], [0, .1], [0, -.1]].map(d => stateAt([p[0] + d[0], p[1] + d[1]])).find(Boolean);
  // the drawn coast line is simplified, so a point up to 5 km off the shore still belongs to its state
  const onLand = p => { const s = stateAt(p); if (s) return s; if (ISLETS.some(c => km(p, c) < 8)) return STATES.find(x => x.name === 'Lakshadweep'); if (seaKm(p, 2) > 20) return; return STATES.find(s => p[0] >= s.box[0] - .05 && p[0] <= s.box[2] + .05 && p[1] >= s.box[1] - .05 && p[1] <= s.box[3] + .05 && s.polys.some(q => lineDist(p, q[0])[0] < 5)); };
  // distance to the nearest sea square in km, looking at most n squares away
  function seaKm(p, n) { let d = 999; for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) { const q = [p[0] + i * MAP.step, p[1] + j * MAP.step], k = km(p, q); if (k < d && !cell(q) && !stateAt(q)) d = k; } return d; }
  const bearing = (a, b) => t('dirs')[(Math.round(Math.atan2((b[0] - a[0]) * Math.cos((a[1] + b[1]) * Math.PI / 360), b[1] - a[1]) / (Math.PI / 4)) + 8) % 8];
  const round = k => k < 20 ? Math.max(1, Math.round(k)) : Math.round(k / 10) * 10;
  function cityText(p) { const c = CITIES.reduce((m, x) => km(p, x) < km(p, m) ? x : m), k = km(p, c), n = c[lang === 'ml' ? 3 : 2]; return k < 12 ? t('city')(n) : t('from')(n, round(k), bearing(c, p)); }
  const stateName = s => lang === 'ml' ? STATE_ML[s.name] : s.name;
  const heights = Uint8Array.from(atob(MAP.heights), c => c.charCodeAt(0));
  const cell = p => { const i = Math.floor((p[0] - MAP.lon0) / MAP.step), j = Math.floor((MAP.lat1 - p[1]) / MAP.step); return i < 0 || j < 0 || i >= MAP.gw || j >= MAP.gh ? 0 : heights[j * MAP.gw + i]; };
  const metres = p => { const v = cell(p); return v ? ((v - 1) / 254) ** 2 * 8848 : 0; };
  const say_m = m => t('height')((m < 100 ? Math.max(10, Math.round(m / 10) * 10) : m < 1000 ? Math.round(m / 50) * 50 : Math.round(m / 100) * 100).toLocaleString('en-IN'));
  const divisionAt = p => { const q = XY(p); return Object.keys(MAP.divisions).find(k => inPolys(q, MAP.divisions[k])); };
  const segDist = (p, a, b) => { const c = Math.cos(p[1] * Math.PI / 180), ax = (a[0] - p[0]) * c, ay = a[1] - p[1], dx = (b[0] - a[0]) * c, dy = b[1] - a[1], l = dx * dx + dy * dy, u = l ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / l)) : 0; return [Math.hypot(ax + u * dx, ay + u * dy) * 111.2, u]; };
  const lineDist = (p, line) => { let best = [1e9, 0]; for (let i = 1; i < line.length; i++) { const [d, u] = segDist(p, line[i - 1], line[i]); if (d < best[0]) best = [d, (i - 1 + u) / (line.length - 1)]; } return best; };
  const pan = lo => (lo - 82) / 14;

  // points every 60 km or so along each river, for the journey
  const stops = {};
  function journey(id) {
    if (stops[id]) return stops[id];
    const r = MAP.rivers[id], out = [r[0]]; let total = 0; for (let i = 1; i < r.length; i++) total += km(r[i - 1], r[i]);
    const step = Math.max(18, Math.min(75, total / 16)); let left = step;
    for (let i = 1; i < r.length; i++) { let a = r[i - 1], d = km(a, r[i]); while (d >= left) { const u = left / d; a = [a[0] + (r[i][0] - a[0]) * u, a[1] + (r[i][1] - a[1]) * u]; out.push(a); d = km(a, r[i]); left = step; } left -= d; }
    if (km(out.at(-1), r.at(-1)) < step * .4 && out.length > 1) out.pop(); out.push(r.at(-1));
    const pts = out.map(p => ({ p, notes: [] }));
    const nearest = c => pts.reduce((m, s, i) => km(s.p, c) < km(pts[m].p, c) ? i : m, 0);
    TOWNS.filter(w => w[4].split(' ').includes(id)).forEach(w => pts[nearest(w)].notes.push(() => lang === 'ml' ? w[3] : w[2]));
    PLACES.filter(q => q.joins === id).forEach(q => { const e = MAP.rivers[q.id].at(-1); if (lineDist(e, r)[0] < 60) pts[nearest(e)].notes.push(() => t('joins')(q[lang], byId[id][lang])); });
    if (byId[id].joins) pts.at(-1).notes.push(() => t('joins')(byId[id][lang], byId[byId[id].joins][lang]));
    return stops[id] = pts;
  }
  // how big a river is at its end, from 0 (stream) to 1 (broad)
  const SIZE = { ganga: 1, brahmaputra: 1, indus: 1, godavari: .95, krishna: .9, mahanadi: .9, narmada: .85, yamuna: .8, kaveri: .8, chenab: .75, sutlej: .75, ghaghara: .75, kosi: .7, gandak: .7, tapi: .7, son: .65, luni: .3, bharathapuzha: .55, bhima: .65, betwa: .55, damodar: .6, periyar: .6, pamba: .5 };
  const riverSize = (id, f) => Math.min(1, (SIZE[id] || .6) * Math.pow(Math.max(0, f), .6));

  // ---------- drawing ----------
  const NS = 'http://www.w3.org/2000/svg', el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.append(e); return e; };
  const svg = $('svg'); $('relief').setAttribute('width', MAP.w); $('relief').setAttribute('height', MAP.h);
  $('border').setAttribute('d', INDIA_STATES.features.map(f => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates).map(q => q.map(r => path(r.map(XY), true)).join('')).join('')).join(''));
  for (const k in MAP.divisions) el('path', { id: 'div-' + k, 'fill-rule': 'evenodd', d: MAP.divisions[k].map(q => q.map(r => path(r, true)).join('')).join('') }, $('divs')).addEventListener('click', e => clickMap(e));
  for (const k in MAP.rivers) el('path', { id: 'riv-' + k, d: path(MAP.rivers[k].map(XY)) }, $('rivers')).addEventListener('click', e => { e.stopPropagation(); if (!dragged) choose(k); });
  let chosen = null, zoom = 1, centre = [MAP.w / 2, MAP.h / 2], cur = [76.3, 10.6];
  function view() {
    const w = MAP.w / zoom, h = MAP.h / zoom, x = Math.max(0, Math.min(MAP.w - w, centre[0] - w / 2)), y = Math.max(0, Math.min(MAP.h - h, centre[1] - h / 2));
    svg.setAttribute('viewBox', `${x} ${y} ${w} ${h}`); $('cursor').setAttribute('r', 9 / Math.sqrt(zoom)); $('zout').disabled = zoom <= 1; $('zin').disabled = zoom >= 5; $('map').classList.toggle('big', zoom > 1); redraw();
  }
  function drawCursor(show = true) { const [x, y] = XY(cur); $('cursor').setAttribute('cx', x); $('cursor').setAttribute('cy', y); $('cursor').style.display = show ? '' : 'none'; if (zoom > 1) { centre = [x, y]; view(); } }
  // ---- names and signs for people who see the map ----
  // Sizes are in screen pixels, so they stay readable on a phone and on a projector.
  const unit = () => { const v = svg.viewBox.baseVal; return Math.min(svg.clientWidth / v.width, svg.clientHeight / v.height) || 1; };
  const textSize = () => Math.max(11, Math.min(20, 7.5 + svg.clientHeight / 110));
  const SIGN = { peak: 'M0 -8L8 6H-8Z', pass: 'M0 -8L8 0L0 8L-8 0Z', end: 'M-6 -6H6V6H-6Z' };
  const signOf = p => p.group === 'peak' ? 'peak' : p.group === 'pass' ? 'pass' : p.group === 'water' && p.sound.lake ? 'lake' : p.group === 'island' && p.shape.r < .5 ? 'end' : '';
  const signs = PLACES.filter(signOf).map(p => {
    const g = el('g', {}, $('signs')), k = signOf(p); el('circle', { class: 'hit', r: 14 }, g); if (k === 'lake') el('circle', { class: k, r: 6.5 }, g); else el('path', { class: k, d: SIGN[k] }, g);
    g.addEventListener('click', e => { e.stopPropagation(); if (!dragged) choose(p.id); }); return { p, g, at: XY(p.shape.at) };
  });
  // which names win when there is no room for all
  const FIRST = ['arabiansea', 'bayofbengal', 'indianocean', 'deccan', 'ganga', 'brahmaputra', 'indus', 'godavari', 'krishna', 'narmada', 'kaveri', 'yamuna', 'mahanadi', 'himadri', 'westernghats', 'easternghats', 'desert', 'lakshadweep', 'andaman', 'nicobar', 'aravalli', 'vindhya', 'satpura', 'k2', 'kangchenjunga', 'anamudi', 'periyar', 'bharathapuzha', 'karakoram', 'purvanchal', 'kanyakumari', 'tapi', 'sutlej', 'malwa', 'chotanagpur', 'palakkadgap', 'nandadevi', 'chilika', 'meghalaya', 'konkan', 'malabar', 'coromandel', 'circar', 'sundarbans', 'rann'];
  const rank = p => { const i = FIRST.indexOf(p.id); return i < 0 ? 100 : i; }, NAMED = PLACES.filter(p => p.group !== 'division' || p.id === 'desert').sort((a, b) => rank(a) - rank(b)), widths = {};
  let waiting = 0, dragged = false;
  function redraw() { if (!waiting) waiting = requestAnimationFrame(() => { waiting = 0; names(); }); }
  function names() {
    const u = unit(), v = svg.viewBox.baseVal, box = $('names'), fs = textSize() / u, taken = []; box.textContent = '';
    const grow = Math.max(.75, Math.min(1.5, textSize() / 13)); for (const s of signs) s.g.setAttribute('transform', `translate(${s.at}) scale(${grow / u})`);
    document.querySelectorAll('#mark text').forEach(sizeMark);
    if (!$('shownames').checked) return;
    const cx = v.x + v.width / 2, cy = v.y + v.height / 2, vw = svg.clientWidth / u / 2, vh = svg.clientHeight / u / 2, L = Math.max(0, cx - vw), R = Math.min(MAP.w, cx + vw), T = Math.max(0, cy - vh), B = Math.min(MAP.h, cy + vh), r = 8 * grow / u;
    for (const s of signs) taken.push([s.at[0] - r, s.at[1] - r, s.at[0] + r, s.at[1] + r]);
    document.querySelectorAll('#mark text').forEach(e => { const b = e.getBBox(); taken.push([b.x, b.y, b.x + b.width, b.y + b.height]); });
    const free = b => b[0] >= L && b[2] <= R && b[1] >= T && b[3] <= B && !taken.some(k => b[0] < k[2] && b[2] > k[0] && b[1] < k[3] && b[3] > k[1]);
    document.querySelectorAll('#mark circle').forEach(e => { const b = e.getBBox(); if (b.width * u < 60) taken.push([b.x, b.y, b.x + b.width, b.y + b.height]); });
    // fewer names on a small map; the rest appear when it is made bigger
    const size = svg.clientHeight * zoom, most = size < 500 ? 24 : size < 900 ? FIRST.length : 999;
    for (const p of NAMED) {
      if (chosen && p.id === chosen.id || rank(p) >= most) continue;
      const s = p.shape, text = p[lang].replace(/ \(.*\)/, ''), e = el('text', { class: p.group, 'font-size': fs, 'stroke-width': fs * .26 }, box); e.textContent = text;
      const key = lang + p.id, w = (widths[key] = widths[key] || e.getComputedTextLength() / fs) * fs, h = fs * 1.25, g = fs * .35;
      const lines = s.river ? [MAP.rivers[s.river]] : s.lines || (s.line ? [s.line] : null), spots = [];
      if (lines) for (const f of [.5, .4, .6, .3, .7, .2, .8]) for (const l of lines) { const [x, y] = XY(l[Math.round((l.length - 1) * f)]); if (s.river) spots.push([x + g, y - h / 2], [x - w - g, y - h / 2], [x - w / 2, y - h - g], [x - w / 2, y + g]); else spots.push([x - w / 2, y - h / 2], [x - w / 2, y - h], [x - w / 2, y]); }
      else {
        const [x, y] = XY(s.at || anchor(p));
        if (signOf(p)) spots.push([x + r + g, y - h / 2], [x - r - g - w, y - h / 2], [x - w / 2, y - r - h], [x - w / 2, y + r]);
        else for (const d of [0, -1.2, 1.2, -2.4, 2.4]) for (const c of [.5, .2, .8]) spots.push([zoom > 1 ? x - w * c : Math.max(L + g, Math.min(R - w - g, x - w * c)), y - h / 2 + d * h]);
      }
      const hit = spots.find(([x, y]) => free([x, y, x + w, y + h])); if (!hit) { e.remove(); continue; }
      e.setAttribute('x', hit[0]); e.setAttribute('y', hit[1] + h * .76); taken.push([hit[0] - g * 1.5, hit[1], hit[0] + w + g * 1.5, hit[1] + h]);
    }
  }
  function sizeMark(e) { const fs = textSize() * 1.35 / unit(); e.setAttribute('font-size', fs); e.setAttribute('stroke-width', fs * .24); const half = e.getComputedTextLength() / 2 + fs * .3; e.setAttribute('x', Math.max(half, Math.min(MAP.w - half, +e.dataset.x))); e.setAttribute('y', Math.max(fs * 1.2, +e.dataset.y)); }
  if (window.ResizeObserver) new ResizeObserver(redraw).observe($('map')); else addEventListener('resize', redraw);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(redraw);
  // The map stays in view while the list is scrolled. If the box is taller than the window, let its lower buttons scroll into view.
  const stick = () => { $('mapbox').style.top = Math.min(10, innerHeight - $('mapbox').offsetHeight - 10) + 'px'; };
  if (window.ResizeObserver) new ResizeObserver(stick).observe($('mapbox')); addEventListener('resize', stick);
  // drag the enlarged map with a mouse or a finger
  let grab = null;
  $('map').addEventListener('pointerdown', e => { dragged = false; if (zoom > 1 && e.isPrimary && !e.button) grab = { x: e.clientX, y: e.clientY, c: middle(), u: unit() }; });
  function middle() { const v = svg.viewBox.baseVal; return [v.x + v.width / 2, v.y + v.height / 2]; }
  addEventListener('pointermove', e => { if (!grab || !e.isPrimary) return; const dx = e.clientX - grab.x, dy = e.clientY - grab.y; if (!dragged && Math.hypot(dx, dy) < 6) return; dragged = true; centre = [grab.c[0] - dx / grab.u, grab.c[1] - dy / grab.u]; view(); });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { grab = null; });

  const anchor = p => { const s = p.shape; if (s.river) { const r = MAP.rivers[s.river]; return r[r.length >> 1]; } if (s.line || s.lines) { const l = s.line || s.lines[0]; return l[l.length >> 1]; } if (s.start) return s.start; if (s.at) return s.at; return { himalaya: [79, 31], plains: [80.5, 26.9], desert: [72, 26.7], plateau: [77.5, 18.5], coast: [80, 14], islands: [92.72, 11.65] }[s.div]; };
  function mark(p) {
    const m = $('mark'); m.textContent = ''; document.querySelectorAll('#divs .on, #rivers .on').forEach(e => e.classList.remove('on')); document.querySelectorAll('.halo').forEach(e => e.remove()); $('divs').classList.remove('dim');
    redraw(); if (!p) return; const s = p.shape;
    if (s.div) { $('div-' + s.div).classList.add('on'); $('divs').classList.add('dim'); }
    if (s.river) { const r = $('riv-' + s.river), h = el('path', { class: 'halo', d: r.getAttribute('d') }); $('rivers').append(h, r); r.classList.add('on'); }
    (s.lines || (s.line ? [s.line] : [])).forEach(l => el('path', { d: path(l.map(XY)) }, m));
    for (const o of s.spots || []) { el('circle', { cx: X(o[0]), cy: Y(o[1]), r: o[2] * K }, m); name(o[lang === 'ml' ? 4 : 3], X(o[0]), Y(o[1]) - o[2] * K - 10); }
    if (s.at) el('circle', { cx: X(s.at[0]), cy: Y(s.at[1]), r: Math.max(13, s.r * K) }, m);
    const a = XY(anchor(p)); if (zoom > 1) { centre = a; view(); }
    if (s.at) name(p[lang], X(s.at[0]), Y(s.at[1]) - Math.max(22, s.r * K + 10)); else if (!s.spots) name(p[lang], a[0], a[1] - 18);
    function name(text, x, y) { const label = el('text', { 'data-x': x, 'data-y': y }, m); label.textContent = text; sizeMark(label); }
  }

  // ---------- speech ----------
  let liveFlip = false;
  function aloud(text) {
    if (!$('speak').checked || !('speechSynthesis' in window)) return;
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = lang === 'ml' ? 'ml-IN' : 'en-IN';
    const v = speechSynthesis.getVoices().find(x => x.lang.replace('_', '-').toLowerCase().startsWith(lang === 'ml' ? 'ml' : 'en-in')); if (v) u.voice = v; speechSynthesis.speak(u);
  }
  function live(text) { $('live').textContent = text + ((liveFlip = !liveFlip) ? '\u00a0' : ''); }
  function tell(text, box) { $(box || 'status').textContent = text; live(text); aloud(text); }

  // ---------- moving on the map ----------
  function look(p) {
    const st = onLand(p), v = cell(p), o = { st, sea: !st && !v, m: metres(p) };
    if (st && /^(Lakshadweep|Andaman)/.test(st.name)) o.div = 'islands'; else o.div = st && divisionAt(p); if (st && !o.div && seaKm(p, 2) < 20) o.div = 'coast'; if (st && !o.div) { let best = 1e9; for (const d of [[.3, 0], [-.3, 0], [0, .3], [0, -.3]]) { const k = divisionAt([p[0] + d[0], p[1] + d[1]]); if (k && best > 1) { o.div = k; best = 1; } } }
    o.sub = o.div === 'coast' && (st.name === 'Gujarat' && seaKm(p, 3) > 30 ? 'gujarat' : st.name === 'Kerala' && seaKm(p, 4) > 24 ? 'midland' : '');
    o.near = PLACES.filter(q => q.group !== 'division' && q.group !== 'plateau').map(q => { const s = q.shape; let d, f = 0; if (s.river) [d, f] = lineDist(p, MAP.rivers[s.river]); else if (s.at) d = Math.max(0, km(p, s.at) - (s.r > .3 ? s.r * 100 : 0)); else d = Math.min(...(s.lines || [s.line]).map(l => lineDist(p, l)[0])); return { q, d, f }; }).sort((a, b) => a.d - b.d);
    return o;
  }
  const seaName = p => p[1] < 8 && p[0] < 88 && p[0] > 73 ? t('ocean') : p[0] < 77.6 ? t('arabian') : t('bengal');
  let last = {};
  function describe(o, full) {
    const out = [];
    const close = o.near.filter(n => n.d < (n.q.shape.river ? 16 : 32)).slice(0, 2).map(n => n.q);
    if (close.length) { const key = close.map(q => q.id).join(); if (full || key !== last.near) out.push(close.map(q => q[lang]).join(', ')); last.near = key; } else last.near = '';
    const where = o.st ? stateName(o.st) : o.near.some(n => /peak|pass/.test(n.q.group) && n.d < 6) ? t('border') : o.sea ? seaName(cur) : t('outside');
    if (full || where !== last.where || !out.length) out.push(where); last.where = where;
    if (o.div) { const k = o.sub || o.div; if (full || k !== last.div) out.push(o.sub ? t(o.sub) : byId[o.div][lang]); last.div = k; } else last.div = '';
    const peak = o.near.find(n => n.q.height && n.d < 13);
    if (peak) out.push(t('peakHeight')(peak.q.height.toLocaleString('en-IN'))); else if (!o.sea) out.push(say_m(o.m));
    if (full) out.push(cityText(cur));
    return [...new Set(out)].map(x => x[0].toUpperCase() + x.slice(1)).join('. ') + '.';
  }
  function soundscape(p, o, seconds) {
    const mix = {}, put = (k, v) => { mix[k] = Math.min(1, Math.max(mix[k] || 0, v)); };
    const r = o.near.find(n => n.q.shape.river); let water = 0;
    if (r && r.d < 80 && !o.sea) { water = Math.pow(1 - r.d / 80, 1.4); const w = S.water(riverSize(r.q.id, r.f)); for (const k in w) put(k, w[k] * water); }
    const lake = o.near.find(n => n.q.group === 'water' && n.q.sound.lake); if (lake && lake.d < 35) put('lake', 1 - lake.d / 40);
    if (o.sea) put('sea', 1);
    else {
      const d = seaKm(p, 8); if (d < 90) put('sea', .75 - d / 130);
      const bg = 1 - water * .7, high = Math.min(1, o.m / 2600);
      if (o.div === 'desert') put('desert', .9 * bg); else if (o.div === 'plains') put('plain', .9 * bg); else if (o.m > 2200) put('mountain', .95 * bg); else if (o.div === 'himalaya' || o.m > 750) { put('forest', .9 * bg); put('mountain', high * .6 * bg); } else put(o.div === 'coast' ? 'plain' : 'plateau', .6 * bg);
    }
    S.play(mix, pan(p[0]), seconds);
  }
  function moveTo(p, full, seconds) { cur = p; drawCursor(); const o = look(p); tell(describe(o, full)); soundscape(p, o, seconds); return o; }
  function go(d, s, seconds) { const p = [cur[0] + d[0] * s, cur[1] + d[1] * s]; endTrip(); if (p[0] < MAP.lon0 + .2 || p[0] > MAP.lon1 - .2 || p[1] < MAP.lat0 + .2 || p[1] > MAP.lat1 - .2) tell(t('edge')); else moveTo(p, !d[0] && !d[1], seconds); }
  document.querySelectorAll('[data-move]').forEach(b => b.addEventListener('click', () => go(b.dataset.move.split(' ').map(Number), .5, 12)));
  $('map').addEventListener('keydown', e => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (d) {
      e.preventDefault(); go(d, e.shiftKey ? .1 : .5);
    } else if (e.key === ' ') { e.preventDefault(); moveTo(cur, true); } else if (e.key === 'Enter') { e.preventDefault(); const n = look(cur).near[0]; if (n) choose(n.q.id); }
  });
  $('map').addEventListener('blur', () => { if (!trip) S.stop(.6); });
  let clicking = false;
  $('map').addEventListener('focus', () => { if (clicking) return; last = {}; setTimeout(() => { if (document.activeElement === $('map')) tell(describe(look(cur), true)); }, 350); });
  function clickMap(e) { if (dragged) return; const r = svg.createSVGPoint(); r.x = e.clientX; r.y = e.clientY; const q = r.matrixTransform(svg.getScreenCTM().inverse()); const lon = q.x / K + MAP.lon0, lat = (Math.atan(Math.exp((top - q.y / K) * Math.PI / 180)) - Math.PI / 4) * 360 / Math.PI; endTrip(); clicking = true; $('map').focus({ preventScroll: true }); clicking = false; moveTo([lon, lat], true); }
  svg.addEventListener('click', e => { if (!e.target.closest('#divs, #rivers, #signs')) clickMap(e); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { endTrip(); S.stop(); if ('speechSynthesis' in window) speechSynthesis.cancel(); } });

  // ---------- choosing a place ----------
  let at = -1, trip = null;
  function hear(p) { if (p.shape.river) S.play(S.water(riverSize(p.id, .45)), pan(anchor(p)[0]) * .5, 14); else S.play(p.sound, pan(anchor(p)[0]) * .6, 14); }
  function fill() {
    const p = chosen; if (!p) return; $('dname').textContent = p[lang]; $('dtext').textContent = p['d_' + lang]; $('follow').hidden = !p.shape.river;
    document.querySelectorAll('#groups button').forEach(b => b.dataset.id === p.id ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); mark(p); nearby(p);
  }
  function choose(id) {
    endTrip(); chosen = byId[id]; at = -1; tripWord(); $('fstatus').textContent = ''; $('detail').hidden = false; fill(); const a = anchor(chosen); cur = a.slice(); last = {}; drawCursor(!chosen.shape.river && !chosen.shape.div); $('status').textContent = chosen[lang];
    // the focus speaks the name, then the live region speaks the details
    $('dname').focus(); hear(chosen); readDetails(true);
  }
  function readDetails(first) { const id = chosen.id, text = chosen['d_' + lang]; aloud(chosen[lang] + '. ' + text); setTimeout(() => { if (chosen.id === id) live(text); }, first ? 250 : 0); }
  $('dread').addEventListener('click', () => { if (trip) pauseTrip(); readDetails(); });
  function nearby(p) {
    const s = p.shape, box = $('nearbox'); box.hidden = !!(s.river || s.div); $('nearlist').textContent = ''; if (box.hidden) return;
    const a = anchor(p);
    const list = look(a).near.filter(n => n.q.id !== p.id && n.d < 600).map(({ q }) => {
      const s2 = q.shape, lines = s2.river ? [MAP.rivers[s2.river]] : s2.lines || (s2.line ? [s2.line] : [[s2.at]]), to = lines.flat().reduce((m, c) => km(a, c) < km(a, m) ? c : m), k = km(a, to);
      return { q, to, k };
    }).sort((x, y) => x.k - y.k).slice(0, 5);
    for (const { q, to, k } of list) {
      const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = q[lang] + (k < 3 ? '' : ', ' + t('away')(round(k), bearing(a, to))); b.addEventListener('click', () => choose(q.id)); li.append(b); $('nearlist').append(li);
    }
  }
  $('dsound').addEventListener('click', () => { endTrip(); hear(chosen); });
  $('back').addEventListener('click', () => { endTrip(); S.stop(.4); if ($('search').value) { $('search').value = ''; filter(); } const b = document.querySelector(`#groups button[data-id="${chosen.id}"]`); b.focus(); });

  function stepRiver(d) {
    const id = chosen.id, pts = journey(id), n = pts.length, before = at; at = Math.max(0, Math.min(n - 1, at + d)); const s = pts[at], st = stateNear(s.p), out = [];
    cur = s.p.slice(); drawCursor(); last = {};
    if (at === 0) out.push(t('source')); if (at === n - 1) out.push(t('mouth')); s.notes.forEach(f => out.push(f()));
    const prev = before >= 0 && before !== at ? stateNear(pts[before].p) : null, sea = !st && !cell(s.p);
    if (before < 0 || before === at || (st && st.name) !== (prev && prev.name)) out.push(st ? stateName(st) : sea ? seaName(s.p) : t('outside'));
    if (!sea) out.push(say_m(metres(s.p))); out.push(t('point')(at + 1, n));
    tell(out.join('. ') + '.', 'fstatus');
    const f = at / (n - 1), mix = S.water(riverSize(id, f)); if (at === n - 1 && !chosen.joins && !['luni', 'pamba', 'damodar'].includes(id)) mix.sea = .7; if (id === 'luni') mix.desert = .5;
    S.play(mix, pan(s.p[0]), trip ? 0 : 12); return at < n - 1;
  }
  $('next').addEventListener('click', () => { endTrip(); stepRiver(1); tripWord(); });
  $('prev').addEventListener('click', () => { endTrip(); stepRiver(-1); tripWord(); });
  function endTrip() { if (!trip) return; clearTimeout(trip); trip = null; tripWord(); S.stop(.8); }
  function tripWord() { $('trip').textContent = t(trip ? 'tripStop' : at > 0 && chosen && chosen.shape.river && at < journey(chosen.id).length - 1 ? 'tripGo' : 'trip'); }
  function pauseTrip() { endTrip(); live(t('paused')); }
  $('trip').addEventListener('click', () => {
    if (trip) return pauseTrip(); if (at >= journey(chosen.id).length - 1) at = -1;
    const go = () => { trip = trip || 1; const more = stepRiver(1); trip = setTimeout(more ? go : endTrip, +$('speed').value); }; trip = 1; tripWord(); go();
  });

  // ---------- lists, language, buttons ----------
  function build() {
    const box = $('groups'); box.textContent = '';
    for (const g of GROUPS) {
      const h = document.createElement('h3'), ul = document.createElement('ul'); h.textContent = g[lang];
      for (const p of PLACES.filter(q => q.group === g.id)) { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.dataset.id = p.id; b.textContent = p[lang]; b.addEventListener('click', () => choose(p.id)); li.append(b); ul.append(li); }
      ul.setAttribute('role', 'list'); box.append(h, ul);
    }
  }
  // search in both languages; Enter opens the first result
  const plain = s => s.toLowerCase().normalize('NFKC').replace(/[\u200c\u200d\s()’'.,-]/g, '').replace(/ൻ/g, 'ന്').replace(/ർ/g, 'ര്').replace(/ൽ/g, 'ല്').replace(/ൾ/g, 'ള്').replace(/ൺ/g, 'ണ്');
  let finding;
  function filter(say) {
    const w = plain($('search').value); let n = 0;
    document.querySelectorAll('#groups ul').forEach(ul => { let any = false; for (const li of ul.children) { const p = byId[li.firstChild.dataset.id], hit = !w || plain(p.en + '|' + p.ml).includes(w); li.hidden = !hit; if (hit) { any = true; n++; } } ul.hidden = !any; ul.previousSibling.hidden = !any; });
    const text = w ? t('found')(n) : ''; $('found').textContent = text; clearTimeout(finding); if (say && w) finding = setTimeout(() => live(text), 700);
  }
  $('search').addEventListener('input', () => filter(true));
  $('search').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && $('search').value.trim()) { const b = document.querySelector('#groups li:not([hidden]) button'); clearTimeout(finding); if (b) b.click(); } });
  function words() {
    html.lang = lang; $('full').textContent = t(document.fullscreenElement ? 'fullOff' : 'fullOn'); document.title = t('title'); document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
    $('lang').textContent = t('other'); $('lang').lang = lang === 'ml' ? 'en' : 'ml'; $('soundbox').setAttribute('aria-label', t('soundbox')); $('zoombox').setAttribute('aria-label', t('zoombox')); $('movebox').setAttribute('aria-label', t('movebox'));
    $('sound').textContent = t(S.isOn() ? 'soundOn' : 'soundOff'); tripWord(); $('status').textContent = ''; $('fstatus').textContent = ''; build(); fill(); filter();
  }
  $('lang').addEventListener('click', () => { endTrip(); lang = lang === 'ml' ? 'en' : 'ml'; last = {}; try { localStorage.setItem('lang', lang); } catch (e) {} words(); });
  S.onBlocked(() => tell(t('blocked')));
  $('sound').addEventListener('click', () => { S.setOn(!S.isOn()); keep('physicalMapSound', S.isOn() ? 'on' : 'off'); $('sound').textContent = t(S.isOn() ? 'soundOn' : 'soundOff'); });
  $('volume').addEventListener('input', e => { S.setVolume(e.target.value / 100); keep('physicalMapVolume', e.target.value); });
  $('speak').addEventListener('change', e => { if (!('speechSynthesis' in window)) return; if (!e.target.checked) return speechSynthesis.cancel(); const v = speechSynthesis.getVoices(); if (v.length && !v.some(x => x.lang.toLowerCase().startsWith(lang))) tell(t('noVoice')); });
  $('zin').addEventListener('click', () => { zoom = Math.min(5, zoom * 1.5); centre = XY(cur); view(); });
  $('zout').addEventListener('click', () => { zoom = zoom < 1.6 ? 1 : zoom / 1.5; view(); });
  function keep(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  try { if (localStorage.getItem('physicalMapSound') === 'off') S.setOn(false); const v = localStorage.getItem('physicalMapVolume'); if (v) { $('volume').value = v; S.setVolume(v / 100); } } catch (e) {}
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
  $('shownames').addEventListener('change', e => { keep('physicalMapNames', e.target.checked ? 'on' : 'off'); redraw(); });
  try { if (localStorage.getItem('physicalMapNames') === 'off') $('shownames').checked = false; } catch (e) {}
  if (document.fullscreenEnabled) { $('full').hidden = false; $('full').addEventListener('click', () => { const r = document.fullscreenElement ? document.exitFullscreen() : $('screen').requestFullscreen(); if (r && r.catch) r.catch(() => {}); }); document.addEventListener('fullscreenchange', () => { $('full').textContent = t(document.fullscreenElement ? 'fullOff' : 'fullOn'); redraw(); }); }
  view(); drawCursor(false); words();
})();
