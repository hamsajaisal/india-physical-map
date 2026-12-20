// Makes relief.webp and map-data.js from open data. Only needed when the map itself changes.
// Usage: node build-map.js <tiles folder> <Natural Earth rivers geojson>
// Needs: npm i sharp d3-contour   (run from a folder where these are installed)
const fs = require('fs'), path = require('path');
const { createRequire } = require('module');
const need = createRequire(process.cwd() + '/x.js');
const sharp = need('sharp');
const [tiles, riversFile] = process.argv.slice(2);
const OUT = path.join(__dirname, '..');

const LON0 = 67.5, LON1 = 98.5, LAT0 = 5.8, LAT1 = 37.8, W = 1000, K = W / (LON1 - LON0);
const my = la => Math.log(Math.tan(Math.PI / 4 + la * Math.PI / 360)) * 180 / Math.PI;
const X = lo => (lo - LON0) * K, Y = la => (my(LAT1) - my(la)) * K, H = Math.round(Y(LAT0));
const invY = y => (Math.atan(Math.exp((my(LAT1) - y / K) * Math.PI / 180)) - Math.PI / 4) * 360 / Math.PI;

const states = new Function(fs.readFileSync(path.join(OUT, 'india-states.js'), 'utf8') + ';return INDIA_STATES')();
const polysOf = g => g.type === 'Polygon' ? [g.coordinates] : g.coordinates;

(async () => {
  const { contours } = need('d3-contour');
  // ---- heights ----
  const tx0 = 44, tx1 = 49, ty0 = 24, ty1 = 31, TW = (tx1 - tx0 + 1) * 256, TH = (ty1 - ty0 + 1) * 256;
  const T = new Float32Array(TW * TH);
  for (let x = tx0; x <= tx1; x++) for (let y = ty0; y <= ty1; y++) {
    const { data, info } = await sharp(path.join(tiles, `${x}-${y}.png`)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) {
      const p = (j * 256 + i) * info.channels;
      T[((y - ty0) * 256 + j) * TW + (x - tx0) * 256 + i] = data[p] * 256 + data[p + 1] + data[p + 2] / 256 - 32768;
    }
  }
  const wpx = 64 * 256;
  const tpx = lo => (lo + 180) / 360 * wpx - tx0 * 256;
  const tpy = la => (0.5 - my(la) / 360) * wpx - ty0 * 256;
  const el = (x, y) => T[Math.max(0, Math.min(TH - 1, y)) * TW + Math.max(0, Math.min(TW - 1, x))];
  const ox = Math.round(tpx(LON0)), oy = Math.round(tpy(LAT1)), PW = Math.round(tpx(LON1)) - ox, PH = Math.round(tpy(LAT0)) - oy;
  const sx = PW / W, svgPolys = g => polysOf(g).map(p => p.map(r => 'M' + r.map(c => X(c[0]).toFixed(1) + ' ' + Y(c[1]).toFixed(1)).join('L') + 'Z').join('')).join('');
  const maskOf = async d => (await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${PW}" height="${PH}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><rect width="100%" height="100%" fill="#000"/><path d="${d}" fill="#fff" fill-rule="evenodd"/></svg>`)).greyscale().raw().toBuffer());
  const india = await maskOf(states.features.map(f => svgPolys(f.geometry)).join(''));

  // ---- relief picture ----
  const stops = [[0, 104, 158, 96], [80, 134, 178, 104], [200, 176, 198, 118], [400, 222, 208, 138], [700, 214, 178, 108], [1200, 190, 142, 84], [2200, 156, 108, 72], [3500, 142, 110, 92], [4800, 196, 184, 176], [6000, 248, 248, 250], [9000, 255, 255, 255]];
  const tint = h => { let i = 1; while (i < stops.length - 1 && h > stops[i][0]) i++; const a = stops[i - 1], b = stops[i], t = Math.max(0, Math.min(1, (h - a[0]) / (b[0] - a[0]))); return [1, 2, 3].map(k => a[k] + (b[k] - a[k]) * t); };
  const img = Buffer.alloc(PW * PH * 3);
  for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) {
    const tx = x + ox, ty = y + oy, h = el(tx, ty), inI = india[y * PW + x] / 255;
    let c;
    if (h <= 0 && inI < .5) { const d = Math.min(1, -h / 3500); c = [150 - 62 * d, 196 - 58 * d, 220 - 38 * d]; }
    else {
      const dx = (el(tx + 1, ty) - el(tx - 1, ty)) / 4400, dy = (el(tx, ty + 1) - el(tx, ty - 1)) / 4400, z = 6;
      const n = Math.hypot(dx * z, dy * z, 1), s = Math.max(0, (dx * z * .5 + dy * z * .5 + .707) / n) / .707;
      const sh = .55 + .45 * Math.min(1.5, s); c = tint(h).map(v => Math.min(255, v * sh));
      const g = (c[0] + c[1] + c[2]) / 3, o = c.map(v => (v * .25 + g * .75) * .35 + 226 * .65);
      c = c.map((v, k) => v * inI + o[k] * (1 - inI));
    }
    for (let k = 0; k < 3; k++) img[(y * PW + x) * 3 + k] = c[k];
  }
  await sharp(img, { raw: { width: PW, height: PH, channels: 3 } }).webp({ quality: 82 }).toFile(path.join(OUT, 'relief.webp'));

  // ---- average heights on a 0.1 degree grid (0 = sea) ----
  const gw = Math.round((LON1 - LON0) / .1), gh = Math.round((LAT1 - LAT0) / .1), grid = Buffer.alloc(gw * gh);
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
    const x0 = Math.round(tpx(LON0 + i * .1)), x1 = Math.round(tpx(LON0 + (i + 1) * .1)), y0 = Math.round(tpy(LAT1 - j * .1)), y1 = Math.round(tpy(LAT1 - (j + 1) * .1));
    let s = 0, n = 0, sea = 0; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const h = el(x, y); n++; if (h <= 0) sea++; else s += h; }
    grid[j * gw + i] = sea > n / 2 ? 0 : Math.max(1, Math.min(255, Math.round(1 + 254 * Math.sqrt(s / Math.max(1, n - sea) / 8848))));
  }

  // ---- physiographic divisions: rules on a grid, then smooth outlines ----
  const interp = (pts, v, a = 0, b = 1) => { if (v <= pts[0][a]) return pts[0][b]; for (let i = 1; i < pts.length; i++) if (v <= pts[i][a]) { const p = pts[i - 1], q = pts[i]; return p[b] + (q[b] - p[b]) * (v - p[a]) / (q[a] - p[a]); } return pts.at(-1)[b]; };
  const foot = [[73.4, 33.1], [74.5, 32.85], [75.3, 32.5], [75.9, 32.05], [76.3, 31.55], [76.7, 31], [77.2, 30.55], [77.8, 30.3], [78.2, 29.95], [78.9, 29.45], [79.5, 29.15], [80.2, 28.95], [84, 27.4], [88, 26.8], [90, 26.85], [92, 26.95], [93, 27], [94, 27.4], [94.8, 27.9], [95.3, 28.1], [95.9, 27.9], [96.1, 27.6]];
  const aravalli = [[24.2, 72.3], [25, 73], [25.8, 73.7], [26.5, 74.4], [27.1, 74.9], [27.8, 75.5], [28.2, 76.2], [28.45, 76.9]]; // lat, lon
  const north = [[76.9, 28.45], [77.3, 27.6], [77.8, 26.9], [78.8, 26.35], [79.8, 25.8], [81, 25.2], [82.5, 24.95], [84.5, 24.7], [85.5, 24.75], [86.5, 25.1], [87.6, 25.1]];
  const bengal = [[21.5, 87.2], [22.4, 86.95], [23.4, 87.2], [24.4, 87.75], [25.1, 87.7]]; // lat, lon
  const nehills = [[24.9, 92.9], [25.4, 92.95], [25.9, 93.6], [26.2, 93.95], [26.5, 94.45], [26.85, 94.95], [27.05, 95.4], [27.35, 95.9], [27.6, 96.1]]; // lat, lon
  const Q = 2, qw = Math.floor(PW / Q), qh = Math.floor(PH / Q), dist = new Float32Array(qw * qh).fill(1e9), ll = (i, j) => [LON0 + (i + .5) * Q / PW * (LON1 - LON0), invY((j + .5) * Q / PH * H)];
  let q = []; for (let j = 0; j < qh; j++) for (let i = 0; i < qw; i++) if (el(i * Q + ox, j * Q + oy) <= 0 && india[j * Q * PW + i * Q] < 128) { dist[j * qw + i] = 0; q.push(j * qw + i); }
  for (let h = 0; h < q.length; h++) { const c = q[h], i = c % qw, j = c / qw | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= qw || y >= qh) continue; if (dist[y * qw + x] > 1e8) { dist[y * qw + x] = dist[c] + 1; q.push(y * qw + x); } } }
  const cls = (lo, la, h, d) => { // d in km
    if (lo > 91.5 && la < 14.5 || lo < 74.2 && la < 13) return 'islands';
    if (la > interp(foot, lo) || lo > 91.5 && lo < 96 && la > interp(foot, lo) - .5 && h > 200 && la > 26.75) return 'himalaya';
    if (lo > 91 && la < 24.9 && !(lo > 92.3 && lo < 93.05 && la > 24.5) || la >= 24.9 && lo > interp(nehills, la)) return 'himalaya';
    if (lo > 89.75 && la > 25.05 && la < 26.6 && (h > 110 && la < 26.1 || lo > 92.4 && la < 26.5 && h > 110)) return 'plateau';
    if (lo > 87 && la > 24.3) return 'plains';
    if (la > 24.2 && lo < interp(aravalli, la) && la < 28.45 || la >= 28.45 && lo < 75.2 - (la - 28.45) * .9) return lo < 75.6 && la > 24.5 && !(lo > 75.1 && la > 28.1) ? 'desert' : (la <= 24.5 ? 'coast' : 'plains');
    if (lo > interp(bengal, la) && la > 21.5) return 'plains';
    if (lo >= 76.9 ? la > interp(north, lo) : la > 28.45) return 'plains';
    if (lo < 73.5 && la > 20 && h < 110) return 'coast';
    if (lo < 78 && (h < 110 && d < 65 || d < 24)) return 'coast';
    if (lo >= 77.4 && h < 90 && d < 95) return 'coast';
    return 'plateau';
  };
  const order = ['himalaya', 'plains', 'desert', 'plateau', 'coast', 'islands'], lab = new Uint8Array(qw * qh);
  for (let j = 0; j < qh; j++) for (let i = 0; i < qw; i++) { const [lo, la] = ll(i, j); lab[j * qw + i] = order.indexOf(cls(lo, la, el(i * Q + ox, j * Q + oy), dist[j * qw + i] * 4.4 * Math.cos(la * Math.PI / 180) )); }
  // drop speckles: majority filter, a few passes, inside India only
  const inQ = (i, j) => india[j * Q * PW + i * Q] >= 128;
  let L = lab; for (let p = 0; p < 4; p++) { const N = L.slice(); for (let j = 3; j < qh - 3; j++) for (let i = 3; i < qw - 3; i++) { if (!inQ(i, j)) continue; const n = [0, 0, 0, 0, 0, 0]; for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) if (inQ(i + a, j + b)) n[L[(j + b) * qw + i + a]]++; N[j * qw + i] = n.indexOf(Math.max(...n)); } L = N; }
  const simp = (r, t) => { const keep = new Uint8Array(r.length); keep[0] = keep[r.length - 1] = 1; const st = [[0, r.length - 1]]; while (st.length) { const [a, b] = st.pop(); let m = 0, k = -1; const [ax, ay] = r[a], [bx, by] = r[b], l = Math.hypot(bx - ax, by - ay); for (let i = a + 1; i < b; i++) { const d = l ? Math.abs((bx - ax) * (ay - r[i][1]) - (ax - r[i][0]) * (by - ay)) / l : Math.hypot(r[i][0] - ax, r[i][1] - ay); if (d > m) { m = d; k = i; } } if (m > t) { keep[k] = 1; st.push([a, k], [k, b]); } } return r.filter((_, i) => keep[i]); };
  const DIV = {}, share = {};
  for (let k = 0; k < order.length; k++) {
    const v = Float64Array.from(L, (c, i) => c === k && inQ(i % qw, i / qw | 0) ? 1 : 0); share[order[k]] = v.reduce((a, b) => a + b);
    const c = contours().size([qw, qh]).thresholds([.5])(v)[0];
    DIV[order[k]] = c.coordinates.map(p => p.filter(r => r.length > (order[k] === 'islands' ? 4 : 14)).map(r => simp(r, .35).map(([x, y]) => [+(x * Q / sx).toFixed(1), +(y * Q / PH * H).toFixed(1)]))).filter(p => p.length);
  }
  console.log('division cells', share);

  // ---- rivers ----
  const ne = JSON.parse(fs.readFileSync(riversFile)), seg = {};
  for (const f of ne.features) if (f.geometry) (seg[f.properties.name] ??= []).push(...(f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates));
  const route = (names, s, e) => {
    const P = [], A = [], ends = [], id = {}, at = c => { const k = c[0].toFixed(3) + ',' + c[1].toFixed(3); if (!(k in id)) { id[k] = P.length; P.push(c); A.push([]); } return id[k]; }, D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    for (const n of names) { if (!seg[n]) throw n; for (const l of seg[n]) { l.forEach((c, i) => { if (i) { const a = at(l[i - 1]), b = at(c), d = D(P[a], P[b]); A[a].push([b, d]); A[b].push([a, d]); } }); ends.push(at(l[0]), at(l.at(-1))); } }
    for (const a of ends) for (let b = 0; b < P.length; b++) { const d = D(P[a], P[b]); if (a !== b && d < .5) { A[a].push([b, d * 4 + .01]); A[b].push([a, d * 4 + .01]); } }
    const near = c => P.reduce((m, p, i) => D(p, c) < D(P[m], c) ? i : m, 0), a = near(s), z = near(e), ds = P.map(() => 1e9), pr = [], done = new Set(); ds[a] = 0;
    for (;;) { let u = -1; for (let i = 0; i < P.length; i++) if (!done.has(i) && ds[i] < 1e9 && (u < 0 || ds[i] < ds[u])) u = i; if (u < 0) throw 'no way ' + names; if (u === z) break; done.add(u); for (const [v, d] of A[u]) if (ds[u] + d < ds[v]) { ds[v] = ds[u] + d; pr[v] = u; } }
    const o = []; for (let u = z; u !== undefined; u = pr[u]) o.unshift(P[u]); return o;
  };
  const meghna = [[90.6, 23.25], [90.7, 22.7], [90.85, 22.2]];
  const R = {
    ganga: [[79.08, 30.93], [78.94, 30.99], [78.73, 31.03], [78.45, 30.73], [78.48, 30.38], [78.6, 30.15], ...route(['Ganges', 'Brahmaputra'], [78.55, 30.1], [90.3, 23.5]), ...meghna],
    brahmaputra: [...route(['Maquan', 'Yarlung', 'Dihang', 'Brahmaputra'], [82.4, 30.4], [90.3, 23.5]), ...meghna],
    indus: route(['Shiquan', 'Indus'], [81.6, 31.4], [67.5, 24.1]),
    jhelum: route(['Jhelum'], [75.4, 33.4], [72.1, 31.2]), chenab: route(['Chenab'], [77.4, 32.3], [70.6, 29]),
    ravi: route(['Ravi'], [76.8, 32.3], [71.8, 30.6]), beas: route(['Beas'], [77.2, 32.3], [75, 31.2]), sutlej: route(['Sutlej'], [81.4, 30.8], [71, 29.4]),
    yamuna: route(['Yamuna'], [78.3, 30.9], [81.9, 25.4]), chambal: route(['Chambal'], [75.7, 22.5], [79.2, 26.5]), son: route(['Son'], [82, 22.7], [84.9, 25.7]),
    ghaghara: route(['Ghäghara'], [80.9, 30.6], [84.7, 25.7]), gandak: route(['Gandak'], [84, 29.2], [85.2, 25.6]), kosi: [...route(['Sapt'], [85.8, 28.6], [87.8, 25.2]).filter((c, i, a) => a.slice(0, i + 1).every(q => q[1] > 25.8 || q[0] < 86)), [87.05, 25.55], [87.25, 25.41]], teesta: route(['Tista'], [88.6, 27.7], [89.7, 25.4]),
    narmada: [...route(['Narmada'], [81.6, 22.8], [73.1, 21.8]), [72.85, 21.68], [72.6, 21.65]], tapi: route(['Tapi'], [78.1, 21.7], [72.7, 21.1]),
    // Natural Earth follows the Shivnath tributary at the start, so the upper part from Sihawa is drawn by hand
    mahanadi: [[81.93, 20.3], [81.7, 20.33], [81.5, 20.45], [81.56, 20.62], [81.68, 20.85], [81.88, 20.97], [82.1, 21.2], [82.18, 21.36], [82.42, 21.55], [82.6, 21.72], [82.95, 21.73], ...route(['Mahäna Nadï'], [83.3, 21.7], [86.2, 20.1]), [86.65, 20.28]],
    godavari: route(['Godävari'], [73.7, 20], [82.3, 16.7]), krishna: route(['Krishna'], [73.8, 18], [80.9, 16]), tungabhadra: route(['Tungabhadra'], [75.3, 13.2], [78.2, 16]),
    kaveri: route(['Cauvery'], [75.7, 12.3], [79.8, 10.9]), pennar: route(['Penner'], [77.6, 13.4], [80.1, 14.6]), mahi: route(['Mahi'], [75, 22.7], [72.9, 22.3]),
    betwa: route(['Betwa'], [77.3, 23.2], [80.2, 25.9]), bhima: route(['Bhima'], [73.7, 19], [77.3, 16.4]),
    // not in Natural Earth: drawn by hand, approximate
    sabarmati: [[73.3, 24.6], [73.15, 24.15], [72.95, 23.7], [72.7, 23.3], [72.58, 23.02], [72.45, 22.65], [72.35, 22.3]],
    luni: [[74.55, 26.45], [74.1, 26.3], [73.6, 26.2], [73, 26.05], [72.4, 25.85], [72.05, 25.6], [71.75, 25.1], [71.4, 24.75], [71.1, 24.5]],
    bharathapuzha: [[77.1, 10.45], [77, 10.62], [76.8, 10.72], [76.65, 10.77], [76.4, 10.76], [76.2, 10.78], [76.03, 10.85], [75.92, 10.79]],
    periyar: [[77.28, 9.28], [77.18, 9.5], [76.98, 9.8], [76.95, 9.95], [76.75, 10.1], [76.55, 10.13], [76.35, 10.11], [76.2, 10.18]],
    damodar: [[84.65, 23.6], [85.1, 23.65], [85.52, 23.62], [85.9, 23.72], [86.15, 23.76], [86.5, 23.7], [86.75, 23.67], [87, 23.6], [87.3, 23.47], [87.6, 23.32], [87.87, 23.2], [88, 23.03], [87.98, 22.8], [88, 22.58], [88.08, 22.35]],
    pamba: [[77.12, 9.43], [77, 9.4], [76.85, 9.36], [76.7, 9.34], [76.55, 9.3], [76.45, 9.4], [76.37, 9.52]],
  };
  const RIV = {}; for (const k in R) { const pts = simp(R[k], .015); RIV[k] = pts.map(c => c.map(v => +v.toFixed(3))); console.log(k, pts.length, R[k].slice(1).reduce((m, c, i) => Math.max(m, Math.hypot(c[0] - R[k][i][0], c[1] - R[k][i][1])), 0).toFixed(2)); }

  fs.writeFileSync(path.join(OUT, 'map-data.js'), `// Made by tools/build-map.js. Do not edit by hand.
// Heights: Terrain Tiles on AWS (SRTM, ETOPO1 and others). Rivers: Natural Earth (public domain); Sabarmati, Luni, Damodar, the Kerala rivers and the upper Mahanadi are drawn by hand.
// Division outlines are approximate, made by simple rules from the heights.
const MAP = ${JSON.stringify({ w: W, h: H, lon0: LON0, lon1: LON1, lat0: LAT0, lat1: LAT1, gw, gh, step: .1, heights: grid.toString('base64'), divisions: DIV, rivers: RIV })};\n`);
})();
