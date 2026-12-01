// Long Paycheck motion engine: deterministic SVG scenes driven by render(t).
const C = {navy:'#12284C', gold:'#F2B632', cream:'#FBF6EA', red:'#D7352B', block:'#C62B22', ink:'#0E1726', grey:'#C9CDD3', dim:'#465876', white:'#FFFFFF'};
const W = 1920, H = 1080;
const FX = (typeof window !== 'undefined' && window.FX) || {};   // production-value layer, on via index_fx.html
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = k => { k = clamp(k); return 1 - Math.pow(1 - k, 3); };          // ease-out cubic
const easeIO = k => { k = clamp(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
const back = k => { k = clamp(k); const c1 = 0.9, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
// progress of an event that starts at s and lasts d
const P = (t, s, d = 0.5) => clamp((t - s) / d);
const money = (v, dec = 0) => '$' + v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec});
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function T(x, y, s, o = {}) {
  const f = o.font === 'anton' ? "Anton" : "Archivo";
  const w = o.weight || (o.font === 'anton' ? 400 : 800);
  return `<text x="${x}" y="${y}" font-family="${f}" font-weight="${w}" font-size="${o.size || 48}" fill="${o.fill || C.cream}"
    text-anchor="${o.anchor || 'start'}" letter-spacing="${o.ls || 0}" opacity="${o.op ?? 1}" ${o.extra || ''}>${esc(s)}</text>`;
}
function R(x, y, w, h, o = {}) {
  const big = FX.paper && (o.fill === C.cream || o.fill === C.white) && w * h > 15000;
  let r = `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${o.rx || 0}" fill="${o.fill || 'none'}"
    stroke="${o.stroke || 'none'}" stroke-width="${o.sw || 0}" opacity="${o.op ?? 1}" ${big && FX.lift ? 'filter="url(#lift)"' : ''} ${o.extra || ''}/>`;
  if (big) r += `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${o.rx || 0}" fill="url(#paper)" opacity="${(o.op ?? 1) * .9}"/>`;
  return r;
}
// brand timeline rule: bar with end ticks
function rule(x, y, w, o = {}) {
  const th = o.th || 8, tk = th * 3.5, col = o.fill || C.gold, op = o.op ?? 1;
  return R(x, y - th / 2, w, th, {fill: col, op}) + R(x, y - tk / 2, th, tk, {fill: col, op}) + R(x + w - th, y - tk / 2, th, tk, {fill: col, op});
}
function G(inner, o = {}) {
  const tr = [];
  if (o.x || o.y) tr.push(`translate(${o.x || 0} ${o.y || 0})`);
  if (o.s !== undefined && o.s !== 1) tr.push(`scale(${o.s})`);
  if (o.r) tr.push(`rotate(${o.r})`);
  return `<g transform="${tr.join(' ')}" opacity="${o.op ?? 1}">${inner}</g>`;
}
function kicker(x, y, s, op = 1) { return T(x, y, s.toUpperCase(), {size: 32, fill: C.gold, ls: 6, op}) ; }

// a paper check, drawn at origin, 760x340
function check(amount, o = {}) {
  const w = 760, h = 340;
  let s = R(0, 0, w, h, {fill: C.cream, rx: 10}) + R(0, 0, w, 18, {fill: C.gold, rx: 4});
  s += T(36, 78, 'PAY TO THE ORDER OF', {size: 22, fill: C.ink, ls: 3, weight: 700});
  s += R(36, 104, 420, 3, {fill: C.grey});
  s += R(w - 300, 46, 264, 92, {fill: 'none', stroke: C.ink, sw: 3, rx: 6});
  s += T(w - 168, 112, amount, {font: 'anton', size: 62, fill: C.ink, anchor: 'middle'});
  for (let i = 0; i < 3; i++) s += R(36, 190 + i * 40, [560, 480, 300][i], 4, {fill: C.grey});
  s += T(36, 312, o.memo || 'MEMO  PENSION PLAN', {size: 20, fill: C.dim, ls: 3, weight: 700});
  s += R(w - 300, 300, 264, 3, {fill: C.ink});
  return s;
}
// a small monthly check chip
function chip(label, o = {}) {
  return R(0, 0, 150, 70, {fill: o.fill || C.cream, rx: 6}) + R(0, 0, 150, 8, {fill: C.gold, rx: 3}) +
    T(75, 52, label, {font: 'anton', size: 30, fill: C.ink, anchor: 'middle'});
}
// a document page with filler lines
function page(w, h, title, lines = 12, o = {}) {
  let s = R(0, 0, w, h, {fill: C.cream, rx: 6});
  s += T(48, 82, title, {size: 30, fill: C.ink, ls: 2, weight: 900});
  const ws = [1, .92, .97, .7, 0, .95, 1, .88, .96, .6, .93, .78, .9, .85];
  for (let i = 0; i < lines; i++) if (ws[i % ws.length]) s += R(48, 130 + i * 38, (w - 96) * ws[i % ws.length], 10, {fill: C.grey, rx: 4});
  return s;
}
function envBack(open) {      // drawn at origin, 600x380: back panel + flap (behind the check)
  const w = 600, h = 380;
  let s = R(0, 0, w, h, {fill: '#DCD2BC', rx: 8});
  const tipY = lerp(h * 0.55, -h * 0.5, open);
  s += `<path d="M0 0 L${w / 2} ${tipY} L${w} 0 Z" fill="${open > .5 ? '#E9E1CF' : '#F3ECDD'}" stroke="#CFC4AA" stroke-width="2"/>`;
  return s;
}
function envFront() {        // the pocket, drawn in front of the check
  const w = 600, h = 380;
  return `<path d="M0 90 L${w / 2} ${h * .62} L${w} 90 L${w} ${h} L0 ${h} Z" fill="#F3ECDD" stroke="#CFC4AA" stroke-width="2"/>` +
    `<path d="M0 ${h} L${w / 2} ${h * .55} L${w} ${h}" fill="none" stroke="#CFC4AA" stroke-width="2"/>`;
}
function bg(t) {             // quiet moving motif: faint gold rule ticks drifting left
  let s = '';
  if (FX.depth) {            // far layer: faint ledger lines + soft light, drifting slower than everything else
    s += `<rect width="1920" height="1080" fill="url(#glow)" opacity="${.55 + .1 * Math.sin(t * .15)}"/>`;
    const dy = (t * 4) % 90;
    for (let y = -90; y < H + 90; y += 90) s += `<rect x="0" y="${y + dy}" width="1920" height="1.5" fill="#F2B632" opacity=".035"/>`;
  }
  const off = (t * 18) % 240;
  for (let x = -240; x < W + 240; x += 240) s += R(x - off, 1040, 4, 18, {fill: '#F2B632', op: .10});
  s += R(0, 1048, W, 3, {fill: '#F2B632', op: .08});
  return s;
}
// on-screen source tags: source(a, b, 'Source: CMS, Apr 2026') shows a small line bottom-left while the figure is on screen
const SRC = [];
function source(a, b, text) { SRC.push({a, b, text}); }
function srcLayer(t) {
  if (!FX.src) return '';
  let s = '';
  for (const x of SRC) {
    if (t < x.a || t > x.b + .4) continue;
    const op = Math.min(clamp((t - x.a) / .4), clamp((x.b + .4 - t) / .4));
    s += T(200, 1024, x.text, {size: 20, fill: C.cream, weight: 700, ls: 1, op: .62 * op});
  }
  return s;
}
// ---------- polish layer (Oct 4 2026): hero moments, kinetic key lines, chapter bar ----------
// hero(a, b, {cx, cy, s1, r}) : slow push 1.00->s1 over [a,b] around (cx,cy), soft gold glow behind the figure, eases back after b
const HEROES = [];
function hero(a, b, o = {}) { HEROES.push({a, b, cx: 960, cy: 540, s1: 1.06, r: 560, ...o}); }
function heroEnv(h, t) { return clamp((t - h.a) / .5) * (1 - clamp((t - h.b) / .8)); }
function heroCam(t) {
  for (const h of HEROES) {
    if (t < h.a || t > h.b + .8) continue;
    const s = 1 + (h.s1 - 1) * easeIO(clamp((t - h.a) / (h.b - h.a))) * (1 - easeIO(clamp((t - h.b) / .8)));
    return {s, cx: h.cx, cy: h.cy};
  }
  return null;
}
function heroGlow(t) {
  let s = '';
  for (const h of HEROES) {
    const e = heroEnv(h, t); if (e <= 0) continue;
    s += `<circle cx="${h.cx}" cy="${h.cy}" r="${h.r}" fill="url(#heroGlow)" opacity="${(.85 * e).toFixed(3)}"/>`;
  }
  return s;
}
function inHero(t) { return HEROES.some(h => t > h.a - .3 && t < h.b + .8); }
// kinetic(a, b, {x, y, size, gold:[words], anchor:'middle'|'start'}) : narration words in [a,b] (from WORDS) appear word by word

const KINETIC = [];
// pass b = null with {n: wordCount} to take the next n narration words from a
function kinetic(a, b, o = {}) {
  const all = (typeof window !== 'undefined' && window.WORDS) || [];
  let words = o.words || (o.n ? all.filter(w => w.s >= a - .05).slice(0, o.n) : all.filter(w => w.s >= a - .05 && w.s < b));
  KINETIC.push({a, b: b ?? (words.length ? words[words.length - 1].e : a + 2), x: 960, y: 560, size: 84, anchor: 'middle', gold: [], hold: 1.2, ...o, words});
}
let _meas = null; const _wcache = {};
function textW(str, size, weight = 900, fam = 'Archivo') {   // measured with real SVG text, so it always matches the render
  const key = `${fam}|${weight}|${size}|${str}`; if (_wcache[key] !== undefined) return _wcache[key];
  if (!_meas) { _meas = document.createElementNS('http://www.w3.org/2000/svg', 'text'); _meas.setAttribute('opacity', '0'); document.getElementById('svg').appendChild(_meas); }
  _meas.setAttribute('font-family', fam); _meas.setAttribute('font-weight', weight); _meas.setAttribute('font-size', size);
  _meas.textContent = str.replace(/ /g, '\u00a0');
  const w = _meas.getComputedTextLength();
  if (document.fonts.check(`${weight} ${size}px ${fam}`)) _wcache[key] = w;
  return w;
}
function kineticLayer(t) {
  let s = '';
  for (const k of KINETIC) {
    const end = k.words.length ? k.words[k.words.length - 1].e + k.hold : k.b;
    if (t < k.a - .2 || t > end + .4) continue;
    const out = 1 - clamp((t - end) / .4), sp = textW(' ', k.size), maxW = k.maxW || 1520;
    // one line if it fits, else the most balanced two-line split; each line centred
    const ws = k.words.map(w => ({...w, wd: textW(w.w, k.size)}));
    const span = (i, j) => ws.slice(i, j).reduce((a, w) => a + w.wd, 0) + sp * (j - i - 1);
    let lines;
    if (span(0, ws.length) <= maxW) lines = [ws];
    else {                                   // best two-line split (smallest widest line); fall back to greedy if still too wide
      let best = 1, bw = 1e9;
      let fit = 1e9;                         // prefer breaking after a sentence or clause end
      for (let i = 1; i < ws.length; i++) {
        const m = Math.max(span(0, i), span(i, ws.length)), cost = m + (/[.,;:!?]$/.test(ws[i - 1].w) ? 0 : 160);
        if (m <= maxW && cost < fit) { fit = cost; bw = m; best = i; }
      }
      if (bw <= maxW) lines = [ws.slice(0, best), ws.slice(best)];
      else { lines = [[]]; let lw = 0; for (const w of ws) { if (lines[lines.length - 1].length && lw + sp + w.wd > maxW) { lines.push([]); lw = 0; } lines[lines.length - 1].push(w); lw += (lw ? sp : 0) + w.wd; } }
    }
    const lh = k.size * 1.18, y0 = k.y - (lines.length - 1) * lh / 2;
    lines.forEach((ln, li) => {
      const total = ln.reduce((a, w) => a + w.wd, 0) + sp * (ln.length - 1);
      let x = k.anchor === 'middle' ? k.x - total / 2 : k.x;
      for (const w of ln) {
        const p = ease(P(t, w.s - .08, .25)), clean = w.w.replace(/[.,!?;:]/g, '').toLowerCase();
        const gold = k.gold.some(g => g.toLowerCase() === clean);
        s += T(x, y0 + li * lh + 12 * (1 - p), w.w, {size: k.size, weight: 900, fill: gold ? C.gold : C.cream, op: p * out});
        x += w.wd + sp;
      }
    });
  }
  return s;
}
// chapters([[name, start], ...], showFrom, showTo, {hide:[[a,b],...], dur}) : thin progress bar + section names across the top
let CHAP = null;
function chapters(list, from, to, o = {}) { CHAP = {list, from, to, hide: o.hide || [], dur: o.dur || to}; }
function chapterBar(t) {
  if (!CHAP || t < CHAP.from - .5 || t > CHAP.to + .5) return '';
  let vis = Math.min(clamp((t - CHAP.from) / .5), clamp((CHAP.to + .5 - t) / .5));
  for (const [a, b] of CHAP.hide) vis *= 1 - Math.min(clamp((t - a + .3) / .3), clamp((b + .3 - t) / .3));
  for (const h of HEROES) vis *= 1 - Math.min(clamp((t - h.a + .3) / .3), clamp((h.b + .8 - t) / .3));
  if (vis <= .001) return '';
  const x0 = 200, x1 = 1720, y = 64, L = CHAP.list;
  const fill = clamp((t - L[0][1]) / (CHAP.to - L[0][1]));
  let s = R(x0, y, x1 - x0, 6, {fill: C.cream, op: .25 * vis, rx: 3}) + R(x0, y, (x1 - x0) * fill, 6, {fill: C.gold, op: vis, rx: 3});
  L.forEach(([name, ts], i) => {
    const xs = x0 + (x1 - x0) * clamp((ts - L[0][1]) / (CHAP.to - L[0][1]));
    const cur = t >= ts && (i === L.length - 1 || t < L[i + 1][1]);
    if (i > 0) s += R(xs - 2, y - 6, 4, 18, {fill: C.cream, op: .5 * vis});
    s += T(xs + (i > 0 ? 14 : 0), y + 44, name.toUpperCase(), {size: 22, weight: 700, ls: 4, fill: cur ? C.gold : C.cream, op: vis * (cur ? 1 : .45)});
  });
  return s;
}
// scene compositor
const SCENES = [];
function scene(a, b, fn, fade = 0.35) { SCENES.push({a, b, fn, fade}); }
function render(t) {
  let out = '';
  for (const sc of SCENES) {
    if (t < sc.a - 0.001 || t > sc.b + sc.fade) continue;
    const op = Math.min(clamp((t - sc.a) / sc.fade + (sc.a === 0 ? 1 : 0)), clamp((sc.b + sc.fade - t) / sc.fade));
    out += `<g opacity="${op}">${sc.fn(t - sc.a, t)}</g>`;
  }
  const cam = heroCam(t);
  if (cam) out = `<g transform="translate(${cam.cx} ${cam.cy}) scale(${cam.s.toFixed(5)}) translate(${-cam.cx} ${-cam.cy})">${out}</g>`;
  document.getElementById('stage').innerHTML = bg(t) + heroGlow(t) + out + srcLayer(t) + kineticLayer(t) + chapterBar(t);
}
// preload every weight the engine draws, so the first frame never measures or paints a fallback font
if (typeof document !== 'undefined' && document.fonts) window.FONTS_READY = Promise.all(['900 100px Archivo', '800 100px Archivo', '700 100px Archivo', '500 100px Archivo', '400 100px Anton'].map(f => document.fonts.load(f)));
