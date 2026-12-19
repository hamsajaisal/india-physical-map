// Nature sounds made with the Web Audio API. No recordings are used.
// Water: the sound of running water comes from thousands of small air bubbles. Each bubble rings at a
// pitch set by its size (3 / radius in metres = Hz), fades quickly and rises a little as it nears the surface.
// Every sound is a seamless loop, made once when it is first needed.
const NatureSound = (() => {
  const SR = 32000;
  let seed = 7;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const TAU = Math.PI * 2;

  // ---- building blocks; all repeat exactly after N samples ----
  const white = N => { const a = new Float32Array(N); for (let i = 0; i < N; i++) a[i] = rnd() * 2 - 1; return a; };
  // smooth random curve from 0 to 1, "rate" changes per second
  function wander(N, rate) {
    const n = Math.max(3, Math.round(N / SR * rate)), p = Array.from({ length: n }, rnd), o = new Float32Array(N);
    for (let i = 0; i < N; i++) { const x = i / N * n, k = x | 0, t = x - k, s = t * t * (3 - 2 * t); o[i] = p[k % n] + (p[(k + 1) % n] - p[k % n]) * s; }
    return o;
  }
  // band of noise; f may be a number or a function of the sample index. Two passes make the loop seamless.
  function band(src, f, q) {
    const N = src.length, o = new Float32Array(N), moving = typeof f === 'function', k = 1 / q;
    let a = 0, b = 0, g = moving ? 0 : Math.tan(Math.PI * f / SR);
    for (let pass = 0; pass < 2; pass++) for (let i = 0; i < N; i++) {
      if (moving && (i & 15) === 0) g = Math.tan(Math.PI * Math.min(f(i), SR * .45) / SR);
      const h = 1 / (1 + g * (g + k)), v3 = src[i] - b, v1 = h * a + g * h * v3, v2 = b + g * v1;
      a = 2 * v1 - a; b = 2 * v2 - b; o[i] = v1 * k;
    }
    return o;
  }
  const add = (out, src, gain) => { const fn = typeof gain === 'function'; for (let i = 0; i < out.length; i++) out[i] += src[i] * (fn ? gain(i) : gain); };

  function bubbles(L, R, { rate, rMin, rMax, gain, density, skew = 1 }) {
    const N = L.length, count = Math.round(rate * N / SR);
    for (let n = 0; n < count; n++) {
      const at = Math.floor(rnd() * N);
      if (density && rnd() > density[at]) continue;
      const r = rMin * Math.pow(rMax / rMin, Math.pow(rnd(), skew)), depth = Math.pow(rnd(), 2.2);
      const f = 3 / r, damp = .13 / r + .0072 * Math.pow(r, -1.5), rise = .12 * depth * damp;
      const amp = gain * (.06 + depth) * Math.pow(r / rMax, .7), pan = .15 + .7 * rnd(), gl = amp * Math.sqrt(1 - pan), gr = amp * Math.sqrt(pan);
      const len = Math.min(Math.ceil(6 / damp * SR), SR * .25 | 0), att = Math.max(8, SR / f * .5), late = Math.floor((rnd() - .5) * 16);
      let ph = 0;
      for (let i = 0; i < len; i++) {
        const t = i / SR; ph += TAU * f * (1 + rise * t) / SR;
        const v = Math.sin(ph) * Math.exp(-damp * t) * (i < att ? i / att : 1);
        L[(at + i) % N] += v * gl; R[(at + i + late + N) % N] += v * gr;
      }
    }
  }
  // rushing water: several bands of noise, each flickering on its own like turbulence
  function rush(L, R, bands) {
    for (const ch of [L, R]) for (const [f, g, flick] of bands) {
      const m = wander(L.length, flick), slow = wander(L.length, .5);
      add(ch, band(white(L.length), f, .9), i => g * (.35 + .9 * m[i] * m[i]) * (.7 + .5 * slow[i]));
    }
  }
  function finish(L, R, level) {
    let s = 0; for (let i = 0; i < L.length; i++) s += L[i] * L[i] + R[i] * R[i];
    const g = level / Math.sqrt(s / (2 * L.length));
    for (const c of [L, R]) for (let i = 0; i < c.length; i++) c[i] = Math.tanh(c[i] * g * 1.1) / 1.1;
    return [L, R];
  }
  const pair = sec => [new Float32Array(SR * sec), new Float32Array(SR * sec)];

  const recipes = {
    // small mountain stream: bright trickle over stones
    stream() {
      const [L, R] = pair(11), d = wander(L.length, 5);
      bubbles(L, R, { rate: 420, rMin: .0008, rMax: .005, gain: .5, density: d });
      bubbles(L, R, { rate: 26, rMin: .004, rMax: .009, gain: .5, density: wander(L.length, 3) });
      rush(L, R, [[420, .05, 7], [900, .07, 9], [1900, .06, 11], [3800, .035, 12]]);
      return finish(L, R, .085);
    },
    // full river: steady rush with gurgles
    river() {
      const [L, R] = pair(13), d = wander(L.length, 3);
      bubbles(L, R, { rate: 260, rMin: .0012, rMax: .011, gain: .5, density: d });
      bubbles(L, R, { rate: 14, rMin: .008, rMax: .018, gain: .55, density: wander(L.length, 2) });
      rush(L, R, [[170, .16, 3], [380, .17, 5], [800, .13, 7], [1700, .08, 9], [3600, .04, 10]]);
      return finish(L, R, .1);
    },
    // broad, slow river near its mouth: deep, soft flow with water lapping
    wide() {
      const [L, R] = pair(15), d = wander(L.length, 1.1).map(v => v * v * 1.3);
      bubbles(L, R, { rate: 90, rMin: .0025, rMax: .016, gain: .5, density: d });
      rush(L, R, [[110, .26, 1.5], [240, .2, 2], [520, .11, 3], [1200, .04, 5], [2600, .015, 6]]);
      return finish(L, R, .085);
    },
    // still water touching a lake shore
    lake() {
      const [L, R] = pair(14), N = L.length, d = new Float32Array(N);
      for (let t = .2; t < 13.6; t += 1.1 + rnd() * .9) { const s = t * SR | 0, len = SR * (.35 + rnd() * .5) | 0, a = .5 + rnd() * .5; for (let i = 0; i < len; i++) d[(s + i) % N] = Math.max(d[(s + i) % N], a * Math.sin(Math.PI * i / len)); }
      bubbles(L, R, { rate: 130, rMin: .0025, rMax: .015, gain: .5, density: d });
      for (const c of [L, R]) { add(c, band(white(N), 420, .8), i => .12 * d[i] + .008); add(c, band(white(N), 1300, .8), i => .05 * d[i] + .003); }
      return finish(L, R, .05);
    },
    // sea: a wave swells, breaks, and the foam hisses back
    sea() {
      const [L, R] = pair(27), N = L.length, swell = [new Float32Array(N), new Float32Array(N)], crash = [new Float32Array(N), new Float32Array(N)], foam = [new Float32Array(N), new Float32Array(N)];
      for (const [t0, a, pan] of [[0, 1, .35], [7.4, .7, .65], [13.6, .95, .5], [20.6, .62, .4]]) for (const c of [0, 1]) {
        const g = a * (c ? Math.sqrt(pan) : Math.sqrt(1 - pan)) * 1.4, off = c ? .25 * (pan - .5) : 0;
        for (let i = 0; i < 9 * SR; i++) {
          const t = i / SR + off, k = (t0 * SR + i | 0) % N;
          swell[c][k] += g * Math.exp(-Math.pow((t - 2.6) / 1.5, 2));
          crash[c][k] += g * (t < 2.3 ? 0 : Math.min(1, (t - 2.3) / .45) * Math.exp(-Math.max(0, t - 2.75) / 1.15));
          foam[c][k] += g * (t < 2.9 ? 0 : Math.min(1, (t - 2.9) / .9) * Math.exp(-Math.max(0, t - 3.8) / 1.6));
        }
      }
      [L, R].forEach((ch, c) => {
        const f1 = wander(N, 9), f2 = wander(N, 14);
        add(ch, band(white(N), 95, .8), i => .5 * swell[c][i] + .06);
        add(ch, band(white(N), 230, .7), i => .42 * crash[c][i] + .16 * swell[c][i] + .02);
        add(ch, band(white(N), 650, .7), i => .42 * crash[c][i] * (.6 + .6 * f1[i]) + .012);
        add(ch, band(white(N), 1800, .7), i => .28 * crash[c][i] * (.5 + .8 * f2[i]) + .1 * foam[c][i]);
        add(ch, band(white(N), 5200, .6), i => .1 * crash[c][i] + .13 * foam[c][i] * (.6 + .6 * f2[i]));
      });
      bubbles(L, R, { rate: 900, rMin: .0006, rMax: .003, gain: .16, density: foam[0] });
      return finish(L, R, .1);
    },
    // high mountain wind with a thin whistle
    mountain() { return wind({ sec: 21, lo: 260, hi: 820, q: 2.2, whistle: .2, leaves: 0, sand: 0, level: .085 }); },
    // forested hills: wind moving through leaves
    forest() { return wind({ sec: 19, lo: 160, hi: 380, q: 1, whistle: 0, leaves: .34, sand: 0, level: .06 }); },
    // desert: low wind carrying dry sand
    desert() { return wind({ sec: 20, lo: 150, hi: 520, q: 1.8, whistle: .05, leaves: 0, sand: .3, level: .07 }); },
    // open plateau: plain steady wind
    plateau() { return wind({ sec: 18, lo: 140, hi: 360, q: 1, whistle: 0, leaves: .08, sand: .03, level: .05 }); },
    // farmland: light breeze and far-off crickets
    plain() {
      const [L, R] = wind({ sec: 17, lo: 130, hi: 260, q: .8, whistle: 0, leaves: .2, sand: 0, level: .035 }), N = L.length;
      for (const [f, per, pan, g] of [[4350, .62, .2, .011], [4720, .81, .8, .008], [4100, .97, .55, .006]]) {
        const n = Math.round(N / SR / per);
        for (let k = 0; k < n; k++) { if (rnd() < .12) continue; const s = (k / n * N + rnd() * 900) | 0, a = g * (.7 + .5 * rnd()); for (let p = 0; p < 3; p++) for (let i = 0; i < 640; i++) { const v = a * Math.sin(TAU * f * i / SR) * Math.pow(Math.sin(Math.PI * i / 640), 2), j = (s + p * 1250 + i) % N; L[j] += v * (1 - pan); R[j] += v * pan; } }
      }
      return [L, R];
    },
  };
  function wind({ sec, lo, hi, q, whistle, leaves, sand, level }) {
    const [L, R] = pair(sec), N = L.length, a = wander(N, .45), b = wander(N, 1.7), gust = new Float32Array(N);
    for (let i = 0; i < N; i++) gust[i] = Math.min(1, .12 + .68 * a[i] + .25 * b[i] * a[i]);
    [L, R].forEach((ch, c) => {
      const g = i => gust[(i + c * 2600) % N], own = wander(N, 2.6);
      add(ch, band(white(N), i => lo + (hi - lo) * g(i) * (.8 + .3 * own[i]), q), i => Math.pow(g(i), 1.6) * (.75 + .5 * own[i]));
      add(ch, band(white(N), 110, .7), i => .55 * g(i) * g(i));
      add(ch, band(white(N), 1500, .6), i => .05 * g(i) * g(i));
      if (whistle) { const w = wander(N, .8); add(ch, band(white(N), i => 760 + 620 * g(i) + 120 * w[i], 14), i => whistle * 2.4 * Math.pow(g(i), 3) * w[i]); }
      if (leaves) { const f1 = wander(N, 11), f2 = wander(N, 17); add(ch, band(white(N), 2600, .7), i => leaves * Math.pow(g(i), 2) * (.3 + f1[i])); add(ch, band(white(N), 5400, .7), i => leaves * .9 * Math.pow(g(i), 2.4) * (.2 + f2[i])); }
      if (sand) { const f = wander(N, 8); add(ch, band(white(N), 6500, .8), i => sand * Math.pow(g(i), 3.2) * (.4 + .8 * f[i])); }
    });
    return finish(L, R, level);
  }

  // ---- player ----
  // how loud each sound is, so that the soft ones are still clear beside a screen reader voice
  const LOUD = { stream: 1.5, river: 1.4, wide: 1.9, lake: 2.6, sea: 1.3, mountain: 2.2, forest: 2.8, desert: 2.4, plateau: 3, plain: 3 };
  let blocked = null;
  let ctx, master, panner, on = true, volume = .8; const layers = {}; let stopTimer;
  const made = {}, make = name => made[name] || (made[name] = recipes[name]());
  // prepare the remaining sounds one by one in quiet moments, so that the first use has no delay
  function warm() { const n = Object.keys(recipes).find(k => !made[k]); if (!n) return; make(n); setTimeout(warm, 400); }
  function start() {
    if (!ctx) {
      setTimeout(warm, 1500);
      try { navigator.audioSession.type = 'playback'; } catch (e) {} // iPhone: play even when the ring switch is on silent
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = volume;
      panner = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain();
      const limit = ctx.createDynamicsCompressor(); limit.threshold.value = -10; limit.knee.value = 8; limit.ratio.value = 12; limit.attack.value = .004; limit.release.value = .25;
      panner.connect(limit); limit.connect(master); master.connect(ctx.destination);
      // if the browser held the sound back, start it at the next key press or touch
      for (const e of ['keydown', 'pointerup', 'touchend', 'click']) document.addEventListener(e, () => { if (on && ctx.state !== 'running') ctx.resume(); }, true);
    }
    if (ctx.state !== 'running') { ctx.resume(); setTimeout(() => { if (ctx.state !== 'running' && blocked) blocked(); }, 1200); }
  }
  function layer(name) {
    if (!layers[name]) {
      const [L, R] = make(name), buf = ctx.createBuffer(2, L.length, SR); buf.getChannelData(0).set(L); buf.getChannelData(1).set(R);
      const src = ctx.createBufferSource(), gain = ctx.createGain(); src.buffer = buf; src.loop = true; gain.gain.value = 0;
      src.connect(gain); gain.connect(panner); src.start(0, rnd() * buf.duration); layers[name] = gain;
    }
    return layers[name];
  }
  // mix: { river: 1, plain: .3 }, pan: -1 (west) to 1 (east), seconds: fade out after this time
  function play(mix, pan = 0, seconds = 0) {
    clearTimeout(stopTimer); if (!on) return; start();
    for (const n in mix) if (mix[n] > .01) layer(n);
    const t = ctx.currentTime;
    for (const n in layers) { layers[n].gain.cancelScheduledValues(t); layers[n].gain.setTargetAtTime(mix[n] > .01 ? mix[n] * LOUD[n] : 0, t, .25); }
    if (panner.pan) panner.pan.setTargetAtTime(Math.max(-.7, Math.min(.7, pan)), t, .2);
    if (seconds) stopTimer = setTimeout(() => stop(1.1), seconds * 1000);
  }
  function stop(fade = .25) { clearTimeout(stopTimer); if (!ctx) return; for (const n in layers) { layers[n].gain.cancelScheduledValues(ctx.currentTime); layers[n].gain.setTargetAtTime(0, ctx.currentTime, fade); } }
  // size 0 = small stream, 1 = broad river near the sea
  function water(size) { return size < .5 ? { stream: Math.cos(size * Math.PI), river: Math.sin(size * Math.PI) } : { river: Math.cos((size - .5) * Math.PI), wide: Math.sin((size - .5) * Math.PI) }; }
  return {
    onBlocked(f) { blocked = f; },
    play, stop, water, recipes, SR,
    setOn(v) { on = v; if (!v) stop(.05); }, isOn: () => on,
    setVolume(v) { volume = v; if (ctx) master.gain.setTargetAtTime(v, ctx.currentTime, .05); },
  };
})();
if (typeof module !== 'undefined') module.exports = NatureSound;
